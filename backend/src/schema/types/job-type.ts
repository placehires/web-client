import { GraphQLObjectType, GraphQLID, GraphQLString, GraphQLList } from "graphql";
import CompanyType from "./company-type";
import Company from "../../models/company";

const JobType = new GraphQLObjectType({
  name: "Job",
  description: "A job posting on the platform",
  fields: () => ({
    id: { type: GraphQLID },
    position: { type: GraphQLString },
    description: { type: GraphQLString },
    location: { type: GraphQLString },
    qualifications: { type: GraphQLList(GraphQLString) },
    skills: { type: GraphQLList(GraphQLString) },
    company: {
      type: CompanyType,
      resolve: (parent) => {
        return Company.findById(parent.companyId);
      }
    }
  })
});

export default JobType;
