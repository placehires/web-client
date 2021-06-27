import {
  ApolloClient,
  ApolloLink,
  InMemoryCache,
  Observable,
  Operation,
  split
} from "@apollo/client";
import { onError } from "@apollo/client/link/error";
import { WebSocketLink } from "@apollo/client/link/ws";
import { getMainDefinition } from "@apollo/client/utilities";
import { alertAction, alertError } from "@matchii-dev/react-component-library";
import * as Sentry from "@sentry/gatsby";
import { createUploadLink } from "apollo-upload-client";
import fetch from "isomorphic-fetch";
import omitDeep from "omit-deep-lodash";
import { SubscriptionClient } from "subscriptions-transport-ws";
import { ErrorCode } from "../generated/graphqlTypes";
import { getUserToken, logout } from "../services/authService";
import { inBrowser } from "../utils/browserUtils";

// Setting token in the header on each request
const request = async (operation: Operation) => {
  const token = await getUserToken();
  operation.setContext({
    headers: {
      authorization: token ? `Bearer ${token}` : ""
    }
  });
  // Omitting __typename that is used by apollo for caching when sending requests
  operation.variables = omitDeep(operation.variables, "__typename");
};

// Creating a request link - attaching token and removing __typename from requests
const requestLink = new ApolloLink(
  (operation, forward) =>
    new Observable((observer) => {
      let handle: ZenObservable.Subscription;
      Promise.resolve(operation)
        .then((op) => request(op))
        .then(() => {
          handle = forward(operation).subscribe({
            next: observer.next.bind(observer),
            error: observer.error.bind(observer),
            complete: observer.complete.bind(observer)
          });
        })
        .catch(observer.error.bind(observer));
      return () => {
        if (handle) handle.unsubscribe();
      };
    })
);

// Creating http link for queries and mutations, with file uploads
const httpLinkWithUpload = createUploadLink({
  uri: `${process.env.GATSBY_BACKEND_URL}graphql`,
  credentials: "include",
  fetch
}) as any; // TODO: update @types/apollo-upload-client when it comes out;

// Creating websocket client and link for subscriptions
const wsClient =
  inBrowser() &&
  new SubscriptionClient(process.env.GATSBY_WEBSOCKET_URI, {
    lazy: true,
    reconnect: true,
    minTimeout: 3000,
    connectionParams: async () => {
      const authToken = await getUserToken();
      return { authToken };
    }
  });
const wsLink = inBrowser() && new WebSocketLink(wsClient);

// Creating a link based on operation
const operationBasedLink = inBrowser()
  ? split(
      // Split based on operation type
      ({ query }) => {
        const definition = getMainDefinition(query);
        return definition.kind === "OperationDefinition" && definition.operation === "subscription";
      },
      wsLink,
      httpLinkWithUpload
    )
  : httpLinkWithUpload;

const errorLink = onError(({ graphQLErrors, networkError }) => {
  if (graphQLErrors) {
    graphQLErrors.map((err) => {
      const { message, extensions, originalError } = err;
      if (extensions) {
        const { code, actionRequired } = extensions;
        if (code === ErrorCode.UNAUTHENTICATED || code === ErrorCode.FORBIDDEN) {
          if (code === ErrorCode.UNAUTHENTICATED) logout();
          else if (!message) alertError("You are not authorized to perform that operation");
          else if (actionRequired) {
            alertAction(message);
          } else alertError(message);
        }
        console.error(err);
      } else {
        alertError();
        console.log(`[GraphQL error]: Message: ${message}`);
        Sentry.captureException(originalError || err);
      }
    });
  }
  if (networkError) {
    if (!("statusCode" in networkError && networkError?.statusCode < 500)) {
      alertError();
      console.log(`[Network error]: ${networkError}`);
    }
    Sentry.captureException(networkError);
  }
});

// Creating apollo client
const client = new ApolloClient({
  link: ApolloLink.from([errorLink, requestLink, operationBasedLink]),
  cache: new InMemoryCache()
});

/** Closes websocket connection and clears cache. Used for logout */
export const logoutApollo = () => {
  wsClient.close();
  client.clearStore();
};

export default client;
