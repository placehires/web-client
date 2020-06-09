import { GraphQLNonNull, GraphQLID, GraphQLList } from "graphql";
import { ForbiddenError } from "apollo-server-express";
import uniq from "lodash/uniqWith";
import Recruiter from "../../models/recruiter";
import Job from "../../models/job";
import JobType from "../types/job-type";
import { SanitizedStringInput } from "../types/custom-scalars";
import { RECRUITER_ROLE } from "../../utils/constants";
import { checkHasOneOfRoles } from "../errors";
import { addMatchApplicantsJob } from "../../services/queue-service";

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
      addMatchApplicantsJob(job);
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
      const job = await Job.findById(id);
      if (!recruiter.companyId.equals(job.companyId)) throw new ForbiddenError("Unauthorized");
      return Job.findByIdAndUpdate(id, rest, { new: true });
    }
  }
};

export default jobMutations;
