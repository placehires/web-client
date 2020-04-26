const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const jobSchema = new Schema({
  companyId: { type: String, ref: "Company", required: true },
  recruiterId: { type: String, ref: "Recruiter", required: true },
  position: String,
  description: String,
  location: String,
  qualifications: [String],
  skills: [String]
});

module.exports = mongoose.model("Job", jobSchema);
