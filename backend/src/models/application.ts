import { createSchema, Type, typedModel, ExtractProps } from "ts-mongoose";
import { APPLICATION_STATUS_DIC } from "../utils/constants";

const applicationSchema = createSchema({
  jobId: Type.objectId({ ref: "Job", required: true }),
  applicantId: Type.string({ ref: "Applicant", required: true }),
  status: Type.string({
    enum: Object.values(APPLICATION_STATUS_DIC),
    default: APPLICATION_STATUS_DIC.CREATED
  })
});

export type ApplicationProps = ExtractProps<typeof applicationSchema>;
export default typedModel("Application", applicationSchema);
