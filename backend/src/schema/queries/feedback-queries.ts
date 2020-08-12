import { GraphQLNonNull, GraphQLList } from "graphql";
import { GraphQLPositiveInt } from "graphql-scalars";
import Feedback from "../../models/feedback";
import { checkUserHasOneOfRoles } from "../errors";
import FeedbackType from "../types/feedback-type";
import { ADMIN_ROLE } from "../../utils/constants";

const feedbackQueries = {
  feedback: {
    description: "Get user feedback (paginated)",
    type: GraphQLList(FeedbackType),
    args: {
      itemsPerPage: { type: GraphQLNonNull(GraphQLPositiveInt) },
      page: { type: GraphQLNonNull(GraphQLPositiveInt) }
    },
    resolve: (parent, { itemsPerPage, page }, { user }) => {
      checkUserHasOneOfRoles(user, [ADMIN_ROLE]);
      return Feedback.find()
        .sort({ createdAt: -1 })
        .skip((page - 1) * itemsPerPage)
        .limit(itemsPerPage);
    }
  }
};

export default feedbackQueries;
