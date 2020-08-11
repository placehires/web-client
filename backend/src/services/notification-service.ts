import Notification from "../models/notification";
import { pubsub } from "./pubsub-service";
import { notificationAdded } from "../utils/triggers";

// creates a notification and send in-app notification to given user
export const createNotification = async (
  receiver: string,
  message: string,
  redirectLink: string,
  sender?: string
) => {
  const newNotification = await new Notification({
    receiver,
    message,
    redirectLink,
    sender
  }).save();
  return pubsub.publish(notificationAdded(receiver), {
    notificationAdded: newNotification
  });
};
