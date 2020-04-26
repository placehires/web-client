const mongoose = require("mongoose");
const { APPLICATION_STATUS_DIC } = require("../utils/constants");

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

module.exports = mongoose.model("Application", applicationSchema);
