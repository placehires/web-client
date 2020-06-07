import Job from "../models/job";
import Recruiter from "../models/recruiter";
import { ForbiddenError } from "apollo-server-express";

// checks if user's id is the same as neededUid
export const checkCorrectUser = (user, neededUid) => {
  if (user.uid !== neededUid) throw new ForbiddenError("Unauthorized");
};

// checks if user has one of the given roles
export const checkHasOneOfRoles = (user, roles) => {
  const role = user.role;
  if (!role || !roles.includes(role)) throw new ForbiddenError("Unauthorized");
};

// check if a recruiter can view an application
export const checkRecruiterHasAccessToApplication = async (user, application) => {
  const [recruiter, job] = await Promise.all([
    Recruiter.findById(user.uid),
    Job.findById(application.jobId)
  ]);
  if (recruiter.companyId !== job.companyId) throw new ForbiddenError("Unauthorized");
};

// check if user is has email verified
export const checkUserEmailVerified = user => {
  if (!user.emailVerified) throw new ForbiddenError("Email not verified");
};
