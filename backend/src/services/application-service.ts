import intersectionBy from "lodash/intersectionBy";
import { Types } from "mongoose";
import Applicant, { ApplicantProps } from "../models/applicant";
import Application, { ApplicationProps } from "../models/application";
import Job, { JobProps } from "../models/job";
import { createNotification } from "./notification-service";
import { sendEmailNotification, sendEmailWithoutName } from "./user-service";
import { jobMatched, newApplicant } from "../templates/email";

// get relative application link
const getRelativeApplicationLink = (applicationId: Types.ObjectId) => "/app/applications";

// get absolute application link
const getFullApplicationLink = (applicationId: Types.ObjectId) =>
  `${process.env.FRONT_END_ORIGIN}${getRelativeApplicationLink(applicationId)}`;

// get relative job application link
const getRelativeJobApplicationsLink = (jobId: Types.ObjectId) => `/app/jobs/${jobId}/applications`;

// get absolute application link
const getFullJobApplicationsLink = (jobId: Types.ObjectId) =>
  `${process.env.FRONT_END_ORIGIN}${getRelativeJobApplicationsLink(jobId)}`;

// matching algorithm for applicant matching
const applicantMatched = (jobPosting: JobProps, applicant: ApplicantProps) => {
  const requiredSkills = jobPosting.skills;
  const similarSkills = intersectionBy(requiredSkills, applicant.skills, (str) =>
    str.toLowerCase()
  );
  return similarSkills.length > requiredSkills.length / 2;
};

// match applicants, send out notification and emails to matched applicants
// used inside a worker
export const matchApplicants = async (jobPosting: JobProps) => {
  console.log(`Matching applicants for job ${jobPosting._id}`);
  const seekingApplicants = await Applicant.find({ seeking: true }, "_id skills firstName");
  seekingApplicants.forEach((applicant) => {
    if (applicantMatched(jobPosting, applicant)) {
      const { _id: uid, firstName } = applicant;
      new Application({ jobId: jobPosting._id, applicantId: uid }).save().then((application) => {
        const redirectLink = getRelativeApplicationLink(application._id);
        const fullLink = getFullApplicationLink(application._id);
        createNotification(uid, "You got a match with a job!", redirectLink);
        sendEmailNotification(uid, "You got a match!", null, jobMatched(firstName, fullLink));
      });
    }
  });
};

// notify (email, and in-app) recruiter about a new application
export const notifyRecruiter = async (application: ApplicationProps) => {
  const job = await Job.findById(application.jobId);
  const redirectLink = getRelativeJobApplicationsLink(application.jobId);
  const fullLink = getFullJobApplicationsLink(application.jobId);
  createNotification(job.recruiterId, "You got a new applicant!", redirectLink);
  sendEmailWithoutName(job.recruiterId, "You got a new applicant!", newApplicant, fullLink);
};
