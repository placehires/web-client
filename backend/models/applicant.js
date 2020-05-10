const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const experienceSchema = new Schema({
  companyName: String,
  description: String,
  startDate: Date,
  endDate: Date
});

const projectSchema = new Schema({
  name: String,
  description: String,
  link: String
});

const educationSchema = new Schema({
  institution: String,
  degree: String,
  startYear: {
    type: Number,
    min: 1980,
    max: 2040
  },
  endYear: {
    type: Number,
    min: 1980,
    max: 2040
  }
});

const applicantSchema = new Schema({
  _id: String,
  backgroundURL: String,
  firstName: String,
  lastName: String,
  seeking: {
    type: Boolean,
    default: false,
  },
  summary: String,
  experience: {
    type: [experienceSchema],
    default: []
  },
  projects: {
    type: [projectSchema],
    default: []
  },
  education: {
    type: [educationSchema]
  },
  skills: {
    type: [String],
    default: []
  },
  jobCategories: {
    type: [String],
    default: []
  }
});

module.exports = mongoose.model("Applicant", applicantSchema);
