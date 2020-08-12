import { GraphQLObjectType, GraphQLID, GraphQLString, GraphQLNonNull } from "graphql";
import { GraphQLDate } from "graphql-scalars";

const FeedbackType = new GraphQLObjectType({
  name: "Feedback",
  description: "User feedback",
  fields: () => ({
    id: { type: GraphQLNonNull(GraphQLID) },
    sender: { type: GraphQLString },
    message: { type: GraphQLString },
    createdAt: { type: GraphQLDate }
  })
});

export default FeedbackType;
