import { navigate } from "gatsby";
import { debounce } from "lodash";
import React from "react";
import { ReactNotificationOptions, store } from "react-notifications-component";
import client from "../apollo/client";
import NotificationPopup from "../components/NotificationPopup";
import { Notification, ReadNotificationsDocument } from "../generated/graphqlTypes";

// /** Updates cached notifications (used when user receives a new notification) */
// const updateCacheNotifications = (receiver: string, notification: Notification) => {
//   const data = client.readQuery({
//     query: NotificationsDocument,
//     variables: { receiver }
//   });
//   data.notifications = [notification, ...data.notifications];
//   client.writeQuery({ query: NotificationsDocument, variables: { receiver }, data });
// };

// Creates a new notification on screen
const createNotification = (options: Partial<ReactNotificationOptions>) => {
  store.addNotification({
    title: "New Notification",
    type: "info",
    insert: "bottom",
    container: "bottom-left",
    animationIn: ["animated", "fadeIn"],
    animationOut: ["animated", "fadeOut"],
    dismiss: {
      duration: 4000,
      pauseOnHover: true,
      showIcon: true
    },
    ...options
  });
};

/**
 * Creates an on screen notification when notification comes from subscription
 * also resets the cache, to make sure new content is displayed
 * Note: alternative would be to track the type of notification, and update all
 * data related to it, which gets harder and messier as the types of notifications grow
 */
export const addNotification = async (notification: Notification & { photoURL?: string }) => {
  const { _id, message, photoURL, redirectLink } = notification;
  // Used instead of client.resetStore() as a workaround of the
  // "Store reset while query was in flight" issue
  // if somehow multiple notifications come at exact same time
  client.cache.reset();
  await client.reFetchObservableQueries();
  createNotification({
    message,
    content: React.createElement(NotificationPopup, {
      message,
      photoURL,
      onClick: () => {
        redirectLink && navigate(redirectLink);
        client.mutate({ mutation: ReadNotificationsDocument, variables: { id: _id } });
      }
    })
  });
};

/** Renders error alert (debounced to limit errors on screen) */
export const alertError = debounce(
  (message = "Oops, something went wrong :(") => {
    createNotification({
      title: "Error!",
      message,
      type: "danger",
      container: "top-center",
      insert: "top"
    });
  },
  1000,
  { trailing: false, leading: true }
);

export const alertSuccess = (message: string) => {
  createNotification({ type: "success", message, title: null });
};

export const alertInfo = (message: string, title?: string) => {
  createNotification({ type: "info", message, title: title });
};

export const alertAction = (message: string) => {
  createNotification({
    container: "top-center",
    type: "info",
    message,
    title: "Action required"
  });
};
