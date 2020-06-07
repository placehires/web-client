import mongoose from "mongoose";
import { APPLICATION_STATUS_DIC } from "../utils/constants";

const Schema = mongoose.Schema;

const applicationSchema = new Schema({
  jobId: { type: String, ref: "Job", required: true },
  applicantId: { type: String, ref: "Applicant", required: true },
  status: {
    type: String,
    enum: Object.values(APPLICATION_STATUS_DIC),
    default: APPLICATION_STATUS_DIC.CREATED
  }
});

export default mongoose.model("Application", applicationSchema);
