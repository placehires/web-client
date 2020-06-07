import { GraphQLNonNull, GraphQLID } from "graphql";
import Applicant from "../../models/applicant";
import ApplicantType from "../types/applicant-type";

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

export default applicantQueries;
