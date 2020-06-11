import { createSchema, Type, typedModel, ExtractProps } from "ts-mongoose";

export const jobSchema = createSchema({
  companyId: Type.objectId({ ref: "Company", required: true }),
  recruiterId: Type.string({ ref: "Recruiter", required: true }),
  position: Type.string(),
  description: Type.string(),
  location: Type.string(),
  qualifications: Type.array({ default: [] }).of(Type.string()),
  skills: Type.array({ default: [] }).of(Type.string())
});

export type JobProps = ExtractProps<typeof jobSchema>;
export default typedModel("Job", jobSchema);
