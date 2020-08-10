import { GraphQLObjectType, GraphQLID, GraphQLString, GraphQLNonNull } from "graphql";
import Company from "../../models/company";
import CompanyType from "./company-type";
import { getUser } from "../../services/user-service";

const RecruiterType = new GraphQLObjectType({
  name: "Recruiter",
  description: "Recruiter user of the platform",
  fields: () => ({
    id: { type: GraphQLNonNull(GraphQLID) },
    avatarURL: {
      type: GraphQLString,
      resolve: async (parent) => {
        const user = await getUser(parent.id);
        return user.photoURL;
      }
    },
    backgroundURL: { type: GraphQLString },
    firstName: { type: GraphQLString },
    lastName: { type: GraphQLString },
    summary: { type: GraphQLString },
    headline: { type: GraphQLString },
    companyId: { type: GraphQLString },
    company: {
      type: CompanyType,
      resolve: (parent) => {
        return Company.findById(parent.companyId);
      }
    }
  })
});

export default RecruiterType;
