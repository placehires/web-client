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
import * as Sentry from "@sentry/gatsby";
import { createUploadLink } from "apollo-upload-client";
import fetch from "isomorphic-fetch";
import omitDeep from "omit-deep-lodash";
import { SubscriptionClient } from "subscriptions-transport-ws";
import { ZenObservable } from "zen-observable-ts";

import { EMAIL_NOT_VERIFIED } from "../constants/graphqlErrors";
import { getUserToken, logout } from "../services/authService";
import { alertAction, alertError } from "../services/notificationService";
import { inBrowser } from "../utils/utils";

// setting token in the header on each request
const request = async (operation: Operation) => {
  const token = await getUserToken();
  operation.setContext({
    headers: {
      authorization: token ? `Bearer ${token}` : ""
    }
  });
  // omitting __typename that is used by apollo for caching when sending requests
  operation.variables = omitDeep(operation.variables, "__typename");
};

// creating a request link - attaching token and removing __typename from requests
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

// creating http link for queries and mutations, with file uploads
const httpLinkWithUpload = createUploadLink({
  uri: `${process.env.GATSBY_BACKEND_URL}graphql`,
  credentials: "include",
  fetch
}) as any; // TODO: update @types/apollo-upload-client when it comes out;

// creating websocket client and link for subscriptions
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

// creating a link based on operation
const operationBasedLink = inBrowser()
  ? split(
      // split based on operation type
      ({ query }) => {
        const definition = getMainDefinition(query);
        return definition.kind === "OperationDefinition" && definition.operation === "subscription";
      },
      wsLink,
      httpLinkWithUpload
    )
  : httpLinkWithUpload;

const errorLink = onError(({ graphQLErrors, networkError, response }) => {
  if (graphQLErrors) {
    graphQLErrors.map((err) => {
      const { message, extensions, originalError } = err;
      if (extensions) {
        const { code } = extensions;
        if (code == "UNAUTHENTICATED") logout();
        else if (code == "FORBIDDEN") {
          if (message === EMAIL_NOT_VERIFIED) alertAction("Please verify your email first! ");
          else alertError("You are not authorized to perform that operation");
        }
      } else {
        alertError();
        console.log(`[GraphQL error]: Message: ${message}`);
        Sentry.captureException(originalError || err);
        if (response) response.errors = undefined;
      }
    });
  }
  if (networkError) {
    if ("statusCode" in networkError && networkError?.statusCode >= 500) {
      alertError();
      console.log(`[Network error]: ${networkError}`);
    }
    Sentry.captureException(networkError);
  }
});

// creating apollo client
const client = new ApolloClient({
  link: ApolloLink.from([errorLink, requestLink, operationBasedLink]),
  cache: new InMemoryCache()
});

// export function close websocket connection (for logout)
export const closeWebsocket = () => {
  wsClient.close();
};

export default client;
