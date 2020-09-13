import {
  GraphQLObjectType,
  GraphQLID,
  GraphQLString,
  GraphQLList,
  GraphQLNonNull,
  GraphQLInt
} from "graphql";
import CompanyType from "./company-type";
import Company from "../../models/company";

export const jobFields = {
  position: { type: GraphQLString },
  description: { type: GraphQLString },
  location: { type: GraphQLString },
  qualifications: { type: GraphQLList(GraphQLString) },
  skills: { type: GraphQLList(GraphQLString) },
  positionType: { type: GraphQLString },
  duration: { type: GraphQLInt },
  yearsOfExperience: { type: GraphQLInt }
};

const JobType = new GraphQLObjectType({
  name: "Job",
  description: "A job posting on the platform",
  fields: () => ({
    id: { type: GraphQLNonNull(GraphQLID) },
    recruiterId: { type: GraphQLNonNull(GraphQLString) },
    company: {
      type: CompanyType,
      resolve: (parent) => {
        return Company.findById(parent.companyId);
      }
    },
    ...jobFields
  })
});

export default JobType;
