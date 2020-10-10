import gql from "graphql-tag";

import { NOTIFICATION_FIELDS } from "../fragments";

export const NOTIFICATIONS = gql`
  query Notifications($receiver: ID!) {
    notifications(receiver: $receiver) {
      ...notificationFields
    }
  }
  ${NOTIFICATION_FIELDS}
`;

export const READ_NOTIFICATION = gql`
  mutation ReadNotifications($id: ID!) {
    readNotification(id: $id) {
      id
      read
    }
  }
`;

export const SUBSCRIBE_NOTIFICATIONS = gql`
  subscription SubscribeNotifications($receiver: ID!) {
    notificationAdded(receiver: $receiver) {
      ...notificationFields
    }
  }
  ${NOTIFICATION_FIELDS}
`;
