import { GraphQLNonNull, GraphQLID, GraphQLList } from "graphql";
import Job from "../../models/job";
import JobType from "../types/job-type";
import { checkHasOneOfRoles } from "../errors";
import { RECRUITER_ROLE } from "../../utils/constants";

const jobQueries = {
  job: {
    description: "Get a specific job posting",
    type: JobType,
    args: {
      id: { type: GraphQLNonNull(GraphQLID) }
    },
    resolve: (parent, { id }) => {
      return Job.findById(id);
    }
  },

  recruiterJobs: {
    type: GraphQLList(JobType),
    resolve: (parent, args, { user }) => {
      checkHasOneOfRoles(user, [RECRUITER_ROLE]);
      return Job.find({ recruiterId: user.uid })
        .sort({ _id: -1 })
        .limit(20);
    }
  }
};

export default jobQueries;
