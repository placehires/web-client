import {
  GraphQLObjectType,
  GraphQLID,
  GraphQLString,
  GraphQLBoolean,
  GraphQLNonNull
} from "graphql";
import { GraphQLDateTime } from "graphql-scalars";

const IssueType = new GraphQLObjectType({
  name: "Issue",
  description: "Issues reported by users",
  fields: () => ({
    id: { type: GraphQLNonNull(GraphQLID) },
    sender: { type: GraphQLString },
    message: { type: GraphQLString },
    createdAt: { type: GraphQLDateTime },
    resolved: { type: GraphQLBoolean }
  })
});

export default IssueType;
