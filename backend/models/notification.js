const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const notificationSchema = new Schema({
  receiver: { type: String, required: true },
  sender: String,
  message: { type: String, required: true },
  redirectLink: String,
  createdAt: { type: Date, default: Date.now },
  read: { type: Boolean, default: false }
});

notificationSchema.index({ receiver: 1, createdAt: -1 });

module.exports = mongoose.model("Notification", notificationSchema);
