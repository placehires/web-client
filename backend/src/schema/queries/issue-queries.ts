import { GraphQLNonNull, GraphQLList, GraphQLBoolean } from "graphql";
import { GraphQLPositiveInt } from "graphql-scalars";
import Issue from "../../models/issue";
import { checkUserHasOneOfRoles } from "../errors";
import IssueType from "../types/issue-type";
import { ADMIN_ROLE } from "../../utils/constants";

const issueQueries = {
  issues: {
    description: "Get reported issues (paginated)",
    type: GraphQLList(IssueType),
    args: {
      itemsPerPage: { type: GraphQLNonNull(GraphQLPositiveInt) },
      page: { type: GraphQLNonNull(GraphQLPositiveInt) },
      resolved: { type: GraphQLBoolean }
    },
    resolve: (parent, { itemsPerPage, page, resolved }, { user }) => {
      checkUserHasOneOfRoles(user, [ADMIN_ROLE]);
      return Issue.find({ resolved })
        .sort({ createdAt: -1 })
        .skip((page - 1) * itemsPerPage)
        .limit(itemsPerPage);
    }
  }
};

export default issueQueries;
