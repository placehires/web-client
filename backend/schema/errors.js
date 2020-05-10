const Job = require("../models/job");
const Recruiter = require("../models/recruiter");
const { ForbiddenError } = require("apollo-server-express");

// checks if user's id is the same as neededUid
exports.checkCorrectUser = (user, neededUid) => {
  if (user.uid !== neededUid) throw new ForbiddenError("Unauthorized");
};

// checks if user has one of the given roles
exports.checkHasOneOfRoles = (user, roles) => {
  const role = user.role;
  if (!role || !roles.includes(role)) throw new ForbiddenError("Unauthorized");
};

// check if a recruiter can view an application
exports.checkRecruiterHasAccessToApplication = async (user, application) => {
  const [recruiter, job] = await Promise.all([
    Recruiter.findById(user.uid),
    Job.findById(application.jobId)
  ]);
  if (recruiter.companyId !== job.companyId) throw new ForbiddenError("Unauthorized");
};

// check if user is has email verified
exports.checkUserEmailVerified = user => {
  if (!user.email_verified) throw new ForbiddenError("Email not verified");
};
