const Notification = require("../models/notification");
const { pubsub } = require("./pubsub-service");
const { notificationAdded } = require("../utils/triggers");

// creates a notification and send in-app notification to given user
exports.createNotification = async (receiver, message, redirectLink, sender) => {
  const newNotification = await Notification.create({ receiver, message, redirectLink, sender });
  return pubsub.publish(notificationAdded(receiver), { notificationAdded: newNotification });
};
