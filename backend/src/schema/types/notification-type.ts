import {
  GraphQLObjectType,
  GraphQLID,
  GraphQLString,
  GraphQLBoolean,
  GraphQLNonNull
} from "graphql";
import { GraphQLDateTime } from "graphql-scalars";

const NotificationType = new GraphQLObjectType({
  name: "Notification",
  description: "A notification sent on the platform",
  fields: () => ({
    id: { type: GraphQLNonNull(GraphQLID), resolve: (parent) => parent._id },
    receiver: { type: GraphQLString },
    sender: { type: GraphQLString },
    message: { type: GraphQLString },
    redirectLink: { type: GraphQLString },
    createdAt: { type: GraphQLDateTime },
    read: { type: GraphQLBoolean }
  })
});

export default NotificationType;
