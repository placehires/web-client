import { GraphQLNonNull, GraphQLList, GraphQLID } from "graphql";
import Notification from "../../models/notification";
import NotificationType from "../types/notification-type";
import { checkCorrectUser } from "../errors";
import { NOTIFICATION_LIMIT } from "../../utils/constants";

const notificationQueries = {
  notifications: {
    description: "Get all notifications of the current user (limited at 20)",
    type: GraphQLList(NotificationType),
    args: {
      receiver: { type: GraphQLNonNull(GraphQLID) }
    },
    resolve: (parent, { receiver }, { user }) => {
      checkCorrectUser(user, receiver);
      return Notification.find({ receiver }).sort({ createdAt: -1 }).limit(NOTIFICATION_LIMIT);
    }
  }
};

export default notificationQueries;
