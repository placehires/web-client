import { createSchema, Type, typedModel } from "ts-mongoose";

const feedbackSchema = createSchema({
  sender: Type.string(),
  message: Type.string({ required: true }),
  createdAt: Type.date({ default: Date.now })
});

feedbackSchema.index({ createdAt: -1 });

export default typedModel("Feedback", feedbackSchema);
