const { GraphQLNonNull, GraphQLID, GraphQLList } = require("graphql");
const { ForbiddenError } = require("apollo-server-express");
const uniq = require("lodash/uniqWith");
const Recruiter = require("../../models/recruiter");
const Job = require("../../models/job");
const JobType = require("../types/job-type");
const { SanitizedStringInput } = require("../types/custom-scalars");
const { RECRUITER_ROLE } = require("../../utils/constants");
const { checkHasOneOfRoles } = require("../errors");
const { addMatchApplicantsJob } = require("../../services/queue-service");

const jobArgs = {
  position: { type: SanitizedStringInput },
  description: { type: SanitizedStringInput },
  location: { type: SanitizedStringInput },
  qualifications: { type: GraphQLList(SanitizedStringInput) },
  skills: { type: GraphQLList(SanitizedStringInput) }
};

const jobMutations = {
  createJob: {
    description: "Create a new job",
    type: JobType,
    args: jobArgs,
    resolve: async (parent, args, { user }) => {
      checkHasOneOfRoles(user, [RECRUITER_ROLE]);
      const recruiter = await Recruiter.findById(user.uid);
      args.companyId = recruiter.companyId;
      args.recruiterId = recruiter._id;
      args.skills = uniq(args.skills);
      const job = await Job.create(args);
      addMatchApplicantsJob(job, recruiter._id);
      return job;
    }
  },

  updateJob: {
    description: "Update the details of a specific job posting",
    type: JobType,
    args: {
      id: { type: GraphQLNonNull(GraphQLID) },
      ...jobArgs
    },
    resolve: async (parent, args, { user }) => {
      const { id, ...rest } = args;
      checkHasOneOfRoles(user, [RECRUITER_ROLE]);
      const recruiter = await Recruiter.findById(user.uid);
      const job = Job.findById(id);
      if (recruiter.companyId !== job.companyId) throw new ForbiddenError("Unauthorized");
      return Job.findByIdAndUpdate(id, { $set: rest }, { new: true });
    }
  }
};

module.exports = jobMutations;
