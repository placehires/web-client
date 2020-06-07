import { GraphQLObjectType, GraphQLList, GraphQLID, GraphQLString, GraphQLInt } from "graphql";
import { URLType } from "./custom-scalars";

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

export default CompanyType;
