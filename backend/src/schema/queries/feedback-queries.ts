import { GraphQLNonNull, GraphQLList, GraphQLInt } from "graphql";
import Feedback from "../../models/feedback";
import { checkUserAuthenticated } from "../errors";
import FeedbackType from "../types/feedback-type";

const feedbackQueries = {
  feedback: {
    description: "Get all user feedback",
    type: GraphQLList(FeedbackType),
    args: {
      itemsPerPage: { type: GraphQLNonNull(GraphQLInt) },
      page: { type: GraphQLNonNull(GraphQLInt) }
    },
    resolve: (parent, { itemsPerPage, page }, { user }) => {
      checkUserAuthenticated(user);
      return Feedback.find()
        .sort({ createdAt: -1 })
        .skip(page > 0 ? (page - 1) * itemsPerPage : 0)
        .limit(itemsPerPage);
    }
  }
};

export default feedbackQueries;
