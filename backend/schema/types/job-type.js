const { GraphQLObjectType, GraphQLID, GraphQLString, GraphQLList } = require("graphql");
const CompanyType = require("./company-type");
const Company = require("../../models/company");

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

module.exports = JobType;
