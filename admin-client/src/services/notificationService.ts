export default {};
// import { store, ReactNotificationOptions } from "react-notifications-component";
// import { navigate } from "gatsby";
// import NotificationPopup from "../components/NotificationPopup";
// import client from "../apollo/client";
// import { READ_NOTIFICATION, NOTIFICATIONS } from "../apollo/operations/notificationOperations";
// import { Notification } from "../generated/graphqlTypes";
//
// // updates cached notifications (used when user receives a new notification)
// const updateCacheNotifications = (receiver: string, notification: Notification) => {
//   const data = client.readQuery({
//     query: NOTIFICATIONS,
//     variables: { receiver }
//   });
//   data.notifications = [notification, ...data.notifications];
//   client.writeQuery({ query: NOTIFICATIONS, variables: { receiver }, data });
// };
//
// // creates a new notification on screen
// const createNotification = (options: Partial<ReactNotificationOptions>) => {
//   store.addNotification({
//     title: "New Notification",
//     type: "info",
//     insert: "bottom",
//     container: "bottom-left",
//     animationIn: ["animated", "fadeIn"],
//     animationOut: ["animated", "fadeOut"],
//     dismiss: {
//       duration: 4000,
//       pauseOnHover: true,
//       showIcon: true
//     },
//     ...options
//   });
// };
//
// // creates an on screen notification when notification comes from subscription
// // also resets the cache, to make sure new content is displayed
// // Note: alternative would be to track the type of notification, and update all
// // data related to it, which gets harder and messier as the types of notifications grow
// export const addNotification = async (notification: Notification & { photoURL?: string }) => {
//   const { id, message, photoURL, redirectLink } = notification;
//   // used instead of client.resetStore() as a workaround of the
//   // "Store reset while query was in flight" issue
//   // if somehow multiple notifications come at exact same time
//   client.cache.reset();
//   await client.reFetchObservableQueries();
//   createNotification({
//     message,
//     content: NotificationPopup({
//       message,
//       photoURL,
//       onClick: () => {
//         redirectLink && navigate(redirectLink);
//         client.mutate({ mutation: READ_NOTIFICATION, variables: { id } });
//       }
//     })
//   });
// };
//
// // renders error alert
// export const alertError = (message = "Oops, something went wrong :(") => {
//   createNotification({
//     title: "Error!",
//     message,
//     type: "danger",
//     container: "top-center",
//     insert: "top"
//   });
// };
//
// export const alertSuccess = (message: string) => {
//   createNotification({ type: "info", message, title: null });
// };
//
// export const alertAction = (message: string) => {
//   createNotification({
//     container: "top-center",
//     type: "info",
//     message,
//     title: "Action required"
//   });
// };
