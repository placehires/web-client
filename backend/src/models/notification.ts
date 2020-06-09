import { createSchema, Type, typedModel, ExtractProps } from "ts-mongoose";
import { jobSchema } from "./job";

const notificationSchema = createSchema({
  receiver: Type.string({ required: true }),
  sender: Type.string(),
  message: Type.string({ required: true }),
  redirectLink: Type.string(),
  createdAt: Type.date({ default: Date.now }),
  read: Type.boolean({ default: false })
});

notificationSchema.index({ receiver: 1, createdAt: -1 });

export type NotificationProps = ExtractProps<typeof notificationSchema>;
export default typedModel("Notification", notificationSchema);
