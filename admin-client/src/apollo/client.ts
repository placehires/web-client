import { ApolloClient } from "apollo-client";
import { InMemoryCache } from "apollo-cache-inmemory";
import { onError } from "apollo-link-error";
import { ApolloLink, Observable, split, Operation } from "apollo-link";
import { createUploadLink } from "apollo-upload-client";
import fetch from "isomorphic-fetch";
import omitDeep from "omit-deep-lodash";
import { WebSocketLink } from "apollo-link-ws";
import { SubscriptionClient } from "subscriptions-transport-ws";
import { getMainDefinition } from "apollo-utilities";
import { ZenObservable } from "zen-observable-ts";
import { getUserToken, logout } from "../services/authService";
import { alertError, alertAction } from "../services/notificationService";
import { EMAIL_NOT_VERIFIED } from "./errors";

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
});

// creating websocket client and link for subscriptions
const wsClient = new SubscriptionClient(
  process.env.REACT_APP_WEBSOCKET_URI || "ws://localhost:3999/graphql",
  {
    lazy: true,
    reconnect: true,
    connectionParams: async () => {
      const authToken = await getUserToken();
      return { authToken };
    }
  },
);
const wsLink = new WebSocketLink(wsClient);

// creating a link based on operation
const operationBasedLink = split(
  // split based on operation type
  ({ query }) => {
    const definition = getMainDefinition(query);
    return definition.kind === "OperationDefinition" && definition.operation === "subscription";
  },
  wsLink,
  httpLinkWithUpload as any // TODO
);

// creating apollo client
const client = new ApolloClient({
  link: ApolloLink.from([
    onError(({ graphQLErrors, networkError }) => {
      if (graphQLErrors) {
        graphQLErrors.forEach(({ message, extensions }) => {
          if (extensions) {
            const { code } = extensions;
            if (code === "UNAUTHENTICATED") logout();
            else if (code === "FORBIDDEN") {
              if (message === EMAIL_NOT_VERIFIED) alertAction("Please verify your email first! ");
              else alertError("You are not authorized to perform that operation");
            } else console.log(`[GraphQL error]: Message: ${message}`);
          } else {
            alertError();
            console.log(`[GraphQL error]: Message: ${message}`);
          }
        });
      }
      if (networkError && "statusCode" in networkError && networkError?.statusCode >= 500) {
        alertError();
        console.log(`[Network error]: ${networkError}`);
      }
    }),
    requestLink,
    operationBasedLink
  ]),
  cache: new InMemoryCache()
});

// export function close websocket connection (for logout)
export const closeWebsocket = () => {
  wsClient.close();
};

export default client;
