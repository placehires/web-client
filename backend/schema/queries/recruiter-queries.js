const { GraphQLNonNull, GraphQLID } = require("graphql");
const Recruiter = require("../../models/recruiter");
const RecruiterType = require("../types/recruiter-type");

const recruiterQueries = {
  recruiter: {
    type: RecruiterType,
    description: "Get a specific recruiter user on the platform",
    args: {
      id: { type: GraphQLNonNull(GraphQLID) }
    },
    resolve: (parent, { id }) => {
      return Recruiter.findById(id);
    }
  }
};

module.exports = recruiterQueries;
