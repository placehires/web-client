import applicantQueries from "./applicant-queries";
import companyQueries from "./company-queries";
import recruiterQueries from "./recruiter-queries";
import jobQueries from "./job-queries";
import notificationQueries from "./notification-queries";
import applicationQueries from "./application-queries";
import feedbackQueries from "./feedback-queries";
import issueQueries from "./issue-queries";

export default Object.assign(
  applicantQueries,
  companyQueries,
  recruiterQueries,
  jobQueries,
  notificationQueries,
  applicationQueries,
  feedbackQueries,
  issueQueries
);
