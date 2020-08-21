import { GraphQLNonNull, GraphQLString } from "graphql";
import Feedback from "../../models/feedback";
import FeedbackType from "../types/feedback-type";
import { checkUserAuthenticated } from "../errors";

const feedbackMutations = {
  createFeedback: {
    description: "Create a new feedback",
    type: FeedbackType,
    args: {
      message: { type: GraphQLNonNull(GraphQLString) }
    },
    resolve: async (parent, { message }, { user }) => {
      checkUserAuthenticated(user);
      return new Feedback({ message, sender: user.uid }).save();
    }
  }
};

export default feedbackMutations;
