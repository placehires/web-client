const applicantQueries = require("./applicant-queries");
const companyQueries = require("./company-queries");
const recruiterQueries = require("./recruiter-queries");
const jobQueries = require("./job-queries");
const notificationQueries = require("./notification-queries");
const applicationQueries = require("./application-queries");

module.exports = Object.assign(
  applicantQueries,
  companyQueries,
  recruiterQueries,
  jobQueries,
  notificationQueries,
  applicationQueries
);
