import { GraphQLObjectType, GraphQLID, GraphQLString, GraphQLBoolean, GraphQLNonNull } from "graphql";
import { URLType, DateType } from "./custom-scalars";

const NotificationType = new GraphQLObjectType({
  name: "Notification",
  description: "A notification sent on the platform",
  fields: () => ({
    id: { type: GraphQLNonNull(GraphQLID), resolve: parent => parent._id },
    receiver: { type: GraphQLString },
    sender: { type: GraphQLID },
    message: { type: GraphQLString },
    redirectLink: { type: URLType },
    createdAt: { type: DateType },
    read: { type: GraphQLBoolean }
  })
});

export default NotificationType;
