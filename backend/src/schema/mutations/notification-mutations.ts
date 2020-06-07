import { GraphQLNonNull, GraphQLID } from "graphql";
import Notification from "../../models/notification";
import NotificationType from "../types/notification-type";

const recruiterMutations = {
  readNotification: {
    description: "Update the read status of a notification to true",
    type: NotificationType,
    args: {
      id: { type: GraphQLNonNull(GraphQLID) }
    },
    resolve: (parent, { id }) => {
      return Notification.findByIdAndUpdate(id, { read: true }, { new: true });
    }
  }
};

export default recruiterMutations;
