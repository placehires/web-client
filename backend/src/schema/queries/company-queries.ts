import { GraphQLNonNull, GraphQLID } from "graphql";
import Company from "../../models/company";
import CompanyType from "../types/company-type";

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

export default companyQueries;
