const { GraphQLObjectType, GraphQLList, GraphQLID, GraphQLString, GraphQLInt } = require("graphql");
const { URLType } = require("./custom-scalars");

const CompanyType = new GraphQLObjectType({
  name: "Company",
  description: "A company on the platform",
  fields: () => ({
    id: { type: GraphQLID },
    name: { type: GraphQLString },
    avatarURL: { type: GraphQLString },
    backgroundURL: { type: GraphQLString },
    overview: { type: GraphQLString },
    headquarters: { type: GraphQLString },
    locations: { type: GraphQLList(GraphQLString) },
    industry: { type: GraphQLString },
    website: { type: URLType },
    companySize: { type: GraphQLInt }
  })
});

module.exports = CompanyType;
