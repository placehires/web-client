import { GraphQLObjectType, GraphQLID, GraphQLString, GraphQLNonNull } from "graphql";
import JobType from "./job-type";
import ApplicantType from "./applicant-type";
import Applicant from "../../models/applicant";
import Job from "../../models/job";

const ApplicationType = new GraphQLObjectType({
  name: "Application",
  description: "A job application sent on the platform",
  fields: () => ({
    id: { type: GraphQLNonNull(GraphQLID) },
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

export default ApplicationType;
