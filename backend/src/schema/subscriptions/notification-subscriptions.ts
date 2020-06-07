import { GraphQLNonNull, GraphQLID } from "graphql";
import NotificationType from "../types/notification-type";
import { checkCorrectUser } from "../errors";
import { pubsub } from "../../services/pubsub-service";
import { notificationAdded } from "../../utils/triggers";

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

export default notificationSubscriptions;
