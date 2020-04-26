const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const recruiterSchema = new Schema({
  _id: String,
  backgroundURL: String,
  firstName: String,
  lastName: String,
  summary: String,
  companyId: { type: String, ref: "Company", required: true }
});

module.exports = mongoose.model("Recruiter", recruiterSchema);
