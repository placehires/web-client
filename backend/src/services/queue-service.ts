import Queue from "bull";
import { BACKGROUND_WORK, MATCH_APPLICANTS, NOTIFY_RECRUITER } from "../utils/triggers";
import { JobProps } from "../models/job";
import { ApplicationProps } from "../models/application";

const jobQueue = new Queue(BACKGROUND_WORK, process.env.REDIS_URL);

// adds a job for applicant matching
export const addMatchApplicantsJob = (jobPosting: JobProps): Promise<Queue.Job<JobProps>> => {
  return jobQueue.add(MATCH_APPLICANTS, jobPosting, { delay: 5000 });
};

// adds a job for recruiter application notification
export const notifyRecruiterOfApplication = (
  application: ApplicationProps
): Promise<Queue.Job<ApplicationProps>> => {
  return jobQueue.add(NOTIFY_RECRUITER, application, { delay: 5000 });
};
