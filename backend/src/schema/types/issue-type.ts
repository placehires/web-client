import {
  GraphQLObjectType,
  GraphQLID,
  GraphQLString,
  GraphQLBoolean,
  GraphQLNonNull
} from "graphql";
import { GraphQLDate } from "graphql-scalars";

const IssueType = new GraphQLObjectType({
  name: "Issue",
  description: "Issues reported by users",
  fields: () => ({
    id: { type: GraphQLNonNull(GraphQLID) },
    sender: { type: GraphQLID },
    message: { type: GraphQLString },
    createdAt: { type: GraphQLDate },
    resolved: { type: GraphQLBoolean }
  })
});

export default IssueType;
