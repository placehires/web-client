const { GraphQLNonNull, GraphQLID, GraphQLList } = require("graphql");
const Job = require("../../models/job");
const JobType = require("../types/job-type");
const { checkHasOneOfRoles } = require("../errors");
const { RECRUITER_ROLE } = require("../../utils/constants");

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

module.exports = jobQueries;
