const Queue = require("bull");
const { BACKGROUND_WORK, MATCH_APPLICANTS, NOTIFY_RECRUITER } = require("../utils/triggers");

const jobQueue = new Queue(BACKGROUND_WORK, process.env.REDIS_URL);

// adds a job for applicant matching
exports.addMatchApplicantsJob = jobPosting => {
  return jobQueue.add(MATCH_APPLICANTS, { jobPosting }, { delay: 5000 });
};

// adds a job for recruiter application notification
exports.notifyRecruiterOfApplication = application => {
  return jobQueue.add(NOTIFY_RECRUITER, { application }, { delay: 5000 });
};
