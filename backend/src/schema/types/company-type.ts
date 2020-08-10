import {
  GraphQLObjectType,
  GraphQLList,
  GraphQLID,
  GraphQLString,
  GraphQLInt,
  GraphQLNonNull
} from "graphql";
import { GraphQLURL } from "graphql-scalars";

const CompanyType = new GraphQLObjectType({
  name: "Company",
  description: "A company on the platform",
  fields: () => ({
    id: { type: GraphQLNonNull(GraphQLID) },
    name: { type: GraphQLString },
    avatarURL: { type: GraphQLString },
    backgroundURL: { type: GraphQLString },
    overview: { type: GraphQLString },
    headquarters: { type: GraphQLString },
    locations: { type: GraphQLList(GraphQLString) },
    industry: { type: GraphQLString },
    website: { type: GraphQLURL },
    companySize: { type: GraphQLInt },
    images: { type: GraphQLList(GraphQLString) }
  })
});

export default CompanyType;
