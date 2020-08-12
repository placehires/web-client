import { GraphQLNonNull, GraphQLID } from "graphql";
import { ForbiddenError } from "apollo-server-express";
import uniq from "lodash/uniqWith";
import Recruiter from "../../models/recruiter";
import Job from "../../models/job";
import JobType, { jobFields } from "../types/job-type";
import { RECRUITER_ROLE } from "../../utils/constants";
import { checkUserHasOneOfRoles } from "../errors";
import { addMatchApplicantsJob } from "../../services/queue-service";

const jobMutations = {
  createJob: {
    description: "Create a new job",
    type: JobType,
    args: jobFields,
    resolve: async (parent, args, { user }) => {
      checkUserHasOneOfRoles(user, [RECRUITER_ROLE]);
      const recruiter = await Recruiter.findById(user.uid);
      args.companyId = recruiter.companyId;
      args.recruiterId = recruiter._id;
      args.skills = uniq(args.skills);
      const job = await Job.create(args);
      await addMatchApplicantsJob(job);
      return job;
    }
  },

  updateJob: {
    description: "Update the details of a specific job posting",
    type: JobType,
    args: {
      id: { type: GraphQLNonNull(GraphQLID) },
      ...jobFields
    },
    resolve: async (parent, args, { user }) => {
      const { id, ...rest } = args;
      checkUserHasOneOfRoles(user, [RECRUITER_ROLE]);
      const [recruiter, job] = await Promise.all([Recruiter.findById(user.uid), Job.findById(id)]);
      if (!recruiter.companyId.equals(job.companyId)) throw new ForbiddenError("Unauthorized");
      return Job.findByIdAndUpdate(id, rest, { new: true });
    }
  }
};

export default jobMutations;
