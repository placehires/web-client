const { GraphQLNonNull, GraphQLID } = require("graphql");
const Notification = require("../../models/notification");
const NotificationType = require("../types/notification-type");

const recruiterMutations = {
  readNotification: {
    description: "Update the read status of a notification to true",
    type: NotificationType,
    args: {
      id: { type: GraphQLNonNull(GraphQLID) }
    },
    resolve: (parent, { id }) => {
      return Notification.findByIdAndUpdate(id, { $set: { read: true } }, { new: true });
    }
  }
};

module.exports = recruiterMutations;
