import { ForbiddenError } from "apollo-server-express";
import { GraphQLList, GraphQLNonNull, GraphQLID, GraphQLInt, GraphQLString } from "graphql";
import { GraphQLUpload } from "graphql-upload";
import Company from "../../models/company";
import Recruiter from "../../models/recruiter";
import CompanyType from "../types/company-type";
import { URLType } from "../types/custom-scalars";
import {
  uploadGraphqlFile,
  getCompanyProfilePath,
  getCompanyBackgroundPath
} from "../../services/storage-service";
import { checkHasOneOfRoles, checkUserAuthenticated } from "../errors";
import { RECRUITER_ROLE } from "../../utils/constants";

const companyMutations = {
  updateCompany: {
    description: "Update a company's profile details",
    type: CompanyType,
    args: {
      id: { type: GraphQLNonNull(GraphQLID) },
      avatarFile: { type: GraphQLUpload },
      backgroundFile: { type: GraphQLUpload },
      name: { type: GraphQLString },
      overview: { type: GraphQLString },
      headquarters: { type: GraphQLString },
      locations: { type: GraphQLList(GraphQLString) },
      industry: { type: GraphQLString },
      website: { type: URLType },
      companySize: { type: GraphQLInt }
    },
    resolve: async (root, args, { user }) => {
      const { id, avatarFile, backgroundFile, ...rest } = args;
      checkHasOneOfRoles(user,[RECRUITER_ROLE]);
      const recruiter = await Recruiter.findById(user.uid);
      if (!recruiter.companyId.equals(id)) throw new ForbiddenError("Unauthorized");
      const [avatarURL, backgroundURL] = await Promise.all([
        uploadGraphqlFile(avatarFile, getCompanyProfilePath(id)),
        uploadGraphqlFile(backgroundFile, getCompanyBackgroundPath(id))
      ]);
      if (avatarURL) rest.avatarURL = avatarURL;
      if (backgroundURL) rest.backgroundURL = backgroundURL;
      return Company.findByIdAndUpdate(id, rest, { new: true });
    }
  }
};

export default companyMutations;
