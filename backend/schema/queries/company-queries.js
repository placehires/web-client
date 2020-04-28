const { GraphQLNonNull, GraphQLID } = require("graphql");
const Company = require("../../models/company");
const CompanyType = require("../types/company-type");

const companyQueries = {
  company: {
    type: CompanyType,
    description: "Get a specific company on the platform",
    args: {
      id: { type: GraphQLNonNull(GraphQLID) }
    },
    resolve: (root, { id }) => {
      return Company.findById(id);
    }
  }
};

module.exports = companyQueries;
