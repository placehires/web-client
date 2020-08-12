import applicantMutations from "./applicant-mutations";
import companyMutations from "./company-mutations";
import recruiterMutations from "./recruiter-mutations";
import jobMutations from "./job-mutations";
import notificationMutations from "./notification-mutations";
import applicationMutations from "./application-mutations";
import feedbackMutations from "./feedback-mutations";
import issueMutations from "./issue-mutations";

export default Object.assign(
  applicantMutations,
  companyMutations,
  recruiterMutations,
  jobMutations,
  notificationMutations,
  applicationMutations,
  feedbackMutations,
  issueMutations
);
