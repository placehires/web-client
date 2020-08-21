import { createSchema, Type, typedModel } from "ts-mongoose";

const issueSchema = createSchema({
  sender: Type.string(),
  message: Type.string({ required: true }),
  createdAt: Type.date({ default: Date.now }),
  resolved: Type.boolean({ default: false })
});

issueSchema.index({ createdAt: -1 });

export default typedModel("Issue", issueSchema);
