const { GraphQLNonNull, GraphQLID } = require("graphql");
const Applicant = require("../../models/applicant");
const ApplicantType = require("../types/applicant-type");

const applicantQueries = {
  applicant: {
    description: "Get a specific applicant user of the platform",
    type: ApplicantType,
    args: {
      id: { type: GraphQLNonNull(GraphQLID) }
    },
    resolve: (parent, { id }) => {
      return Applicant.findById(id);
    }
  }
};

module.exports = applicantQueries;
