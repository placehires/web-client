const { GraphQLObjectType, GraphQLID, GraphQLString } = require("graphql");
const Company = require("../../models/company");
const CompanyType = require("./company-type");
const { getUser } = require("../../services/user-service");

const RecruiterType = new GraphQLObjectType({
  name: "Recruiter",
  description: "Recruiter user of the platform",
  fields: () => ({
    id: { type: GraphQLID },
    avatarURL: {
      type: GraphQLString,
      resolve: async parent => {
        const user = await getUser(parent.id);
        return user.photoURL;
      }
    },
    backgroundURL: { type: GraphQLString },
    firstName: { type: GraphQLString },
    lastName: { type: GraphQLString },
    summary: { type: GraphQLString },
    companyId: { type: GraphQLString },
    company: {
      type: CompanyType,
      resolve: parent => {
        return Company.findById(parent.companyId);
      }
    }
  })
});

module.exports = RecruiterType;
