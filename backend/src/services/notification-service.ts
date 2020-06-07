import Notification from "../models/notification";
import { pubsub } from "./pubsub-service";
import { notificationAdded } from "../utils/triggers";

// creates a notification and send in-app notification to given user
export const createNotification = async (receiver, message, redirectLink, sender?) => {
  const newNotification = await Notification.create({ receiver, message, redirectLink, sender });
  return pubsub.publish(notificationAdded(receiver), { notificationAdded: newNotification });
};
