import { createSchema, Type, typedModel, ExtractProps } from "ts-mongoose";
import { POSITION_TYPE_DIC } from "../utils/constants";

export const jobSchema = createSchema({
  companyId: Type.objectId({ ref: "Company", required: true }),
  recruiterId: Type.string({ ref: "Recruiter", required: true }),
  position: Type.string(),
  positionType: Type.string({
    enum: Object.values(POSITION_TYPE_DIC)
  }),
  duration: Type.number(),
  yearsOfExperience: Type.number({
    min: 0
  }),
  description: Type.string(),
  location: Type.string(),
  qualifications: Type.array({ default: [] }).of(Type.string()),
  skills: Type.array({ default: [] }).of(Type.string())
});

export type JobProps = ExtractProps<typeof jobSchema>;
export default typedModel("Job", jobSchema);
