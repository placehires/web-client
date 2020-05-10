const { GraphQLObjectType, GraphQLID, GraphQLString, GraphQLBoolean } = require("graphql");
const { URLType, DateType } = require("./custom-scalars");

const NotificationType = new GraphQLObjectType({
  name: "Notification",
  description: "A notification sent on the platform",
  fields: () => ({
    id: { type: GraphQLID, resolve: parent => parent._id },
    receiver: { type: GraphQLString },
    sender: { type: GraphQLID },
    message: { type: GraphQLString },
    redirectLink: { type: URLType },
    createdAt: { type: DateType },
    read: { type: GraphQLBoolean }
  })
});

module.exports = NotificationType;
