import { GraphQLNonNull, GraphQLString, GraphQLID } from "graphql";
import Issue from "../../models/issue";
import IssueType from "../types/issue-type";
import { checkUserAuthenticated, checkUserHasOneOfRoles } from "../errors";
import { ADMIN_ROLE } from "../../utils/constants";

const issueMutations = {
  createIssue: {
    description: "Create (report) a new issue",
    type: IssueType,
    args: {
      message: { type: GraphQLNonNull(GraphQLString) }
    },
    resolve: async (parent, { message }, { user }) => {
      checkUserAuthenticated(user);
      return new Issue({ message, sender: user.uid }).save();
    }
  },

  resolveIssue: {
    description: "Mark issue as resolved",
    type: IssueType,
    args: {
      id: { type: GraphQLNonNull(GraphQLID) }
    },
    resolve: async (parent, { id }, { user }) => {
      checkUserHasOneOfRoles(user, [ADMIN_ROLE]);
      return Issue.findByIdAndUpdate(id, { resolved: true });
    }
  }
};

export default issueMutations;
