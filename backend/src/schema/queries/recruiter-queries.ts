import { GraphQLNonNull, GraphQLID } from "graphql";
import Recruiter from "../../models/recruiter";
import RecruiterType from "../types/recruiter-type";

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

export default recruiterQueries;
