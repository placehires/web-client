import { GraphQLNonNull, GraphQLID } from "graphql";
import Notification from "../../models/notification";
import NotificationType from "../types/notification-type";
import { checkCorrectUser } from "../errors";

const recruiterMutations = {
  readNotification: {
    description: "Update the read status of a notification to true",
    type: NotificationType,
    args: {
      id: { type: GraphQLNonNull(GraphQLID) }
    },
    resolve: async (parent, { id }, { user }) => {
      const notification = await Notification.findById(id);
      checkCorrectUser(user, notification.receiver);
      return Notification.findByIdAndUpdate(id, { read: true }, { new: true });
    }
  }
};

export default recruiterMutations;
