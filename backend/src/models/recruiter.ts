import { createSchema, Type, typedModel, ExtractProps } from "ts-mongoose";

const recruiterSchema = createSchema({
  _id: Type.string(),
  backgroundURL: Type.string(),
  firstName: Type.string(),
  lastName: Type.string(),
  summary: Type.string(),
  headline: Type.string(),
  companyId: Type.objectId({ ref: "Company", required: true })
});

export type RecruiterProps = ExtractProps<typeof recruiterSchema>;
export default typedModel("Recruiter", recruiterSchema);
