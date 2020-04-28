const applicantMutations = require("./applicant-mutations");
const companyMutations = require("./company-mutations");
const recruiterMutations = require("./recruiter-mutations");
const jobMutations = require("./job-mutations");
const notificationMutations = require("./notification-mutations");
const applicationMutations = require("./application-mutations");

module.exports = Object.assign(
  applicantMutations,
  companyMutations,
  recruiterMutations,
  jobMutations,
  notificationMutations,
  applicationMutations
);
