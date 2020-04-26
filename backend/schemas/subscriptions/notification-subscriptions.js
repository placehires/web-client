const { GraphQLNonNull, GraphQLID } = require("graphql");
const NotificationType = require("../types/notification-type");
const { checkCorrectUser } = require("../errors");
const { pubsub } = require("../../services/pubsub-service");
const { notificationAdded } = require("../../utils/triggers");

const notificationSubscriptions = {
  notificationAdded: {
    description: "Add a new notification for a specific user.",
    type: NotificationType,
    args: {
      receiver: { type: GraphQLNonNull(GraphQLID) }
    },
    subscribe: (parent, { receiver }, { user }) => {
      checkCorrectUser(user, receiver);
      return pubsub.asyncIterator(notificationAdded(receiver));
    }
  }
};

module.exports = notificationSubscriptions;
