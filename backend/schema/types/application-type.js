const { GraphQLObjectType, GraphQLID, GraphQLString } = require("graphql");
const JobType = require("./job-type");
const ApplicantType = require("./applicant-type");
const Applicant = require("../../models/applicant");
const Job = require("../../models/job");

const ApplicationType = new GraphQLObjectType({
  name: "Application",
  description: "A job application sent on the platform",
  fields: () => ({
    id: { type: GraphQLID },
    status: { type: GraphQLString },
    applicant: {
      type: ApplicantType,
      resolve: (parent) => {
        return Applicant.findById(parent.applicantId);
      }
    },
    job: {
      type: JobType,
      resolve: (parent) => {
        return Job.findById(parent.jobId);
      }
    }
  })
});

module.exports = ApplicationType;
