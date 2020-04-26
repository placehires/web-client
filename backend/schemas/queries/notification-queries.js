const { GraphQLNonNull, GraphQLList, GraphQLID } = require("graphql");
const Notification = require("../../models/notification");
const NotificationType = require("../types/notification-type");
const { checkCorrectUser } = require("../errors");
const { NOTIFICATION_LIMIT } = require("../../utils/constants");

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

module.exports = notificationQueries;
