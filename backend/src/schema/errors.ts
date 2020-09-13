import { AuthenticationError, ForbiddenError } from "apollo-server-express";
import { User } from "user";
import Job from "../models/job";
import Recruiter from "../models/recruiter";
import application, { ApplicationProps } from "../models/application";

// checks if user is authenticated
export const checkUserAuthenticated = (user: User) => {
  if (!user) throw new AuthenticationError("No valid token provided");
};

// checks if user's id is the same as neededUid
export const checkCorrectUser = (user: User, neededUid: string) => {
  checkUserAuthenticated(user);
  if (user.uid !== neededUid) throw new ForbiddenError("Unauthorized");
};

// checks if user has one of the given roles
export const checkUserHasOneOfRoles = (user: User, roles: string[]) => {
  checkUserAuthenticated(user);
  const { role } = user;
  if (!role || !roles.includes(role)) throw new ForbiddenError("Unauthorized");
};

// check if a recruiter can view an application
export const checkRecruiterHasAccessToApplication = async (
  user: User,
  application: ApplicationProps
) => {
  checkUserAuthenticated(user);
  const [recruiter, job] = await Promise.all([
    Recruiter.findById(user.uid),
    Job.findById(application.jobId)
  ]);
  if (!recruiter.companyId.equals(job.companyId)) throw new ForbiddenError("Unauthorized");
};

// check if application status is same as given status
export const checkAppHasStatus = (user: User, application: ApplicationProps, status: string) => {
  checkUserAuthenticated(user);
  if (application.status != status) throw new ForbiddenError("Invalid Operation");
}

// check if user is has email verified
export const checkUserEmailVerified = (user: User) => {
  checkUserAuthenticated(user);
  if (!user.emailVerified) throw new ForbiddenError("Email not verified");
};
