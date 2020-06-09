import { ForbiddenError } from "apollo-server-express";
import { GraphQLList, GraphQLNonNull, GraphQLID, GraphQLInt } from "graphql";
import { GraphQLUpload } from "graphql-upload";
import Company from "../../models/company";
import Recruiter from "../../models/recruiter";
import CompanyType from "../types/company-type";
import { SanitizedStringInput, URLType } from "../types/custom-scalars";
import {
  uploadGraphqlFile,
  getCompanyProfilePath,
  getCompanyBackgroundPath
} from "../../services/storage-service";

const companyMutations = {
  updateCompany: {
    description: "Update a company's profile details",
    type: CompanyType,
    args: {
      id: { type: GraphQLNonNull(GraphQLID) },
      avatarFile: { type: GraphQLUpload },
      backgroundFile: { type: GraphQLUpload },
      name: { type: SanitizedStringInput },
      overview: { type: SanitizedStringInput },
      headquarters: { type: SanitizedStringInput },
      locations: { type: GraphQLList(SanitizedStringInput) },
      industry: { type: SanitizedStringInput },
      website: { type: URLType },
      companySize: { type: GraphQLInt }
    },
    resolve: async (root, args, { user }) => {
      const { id, avatarFile, backgroundFile, ...rest } = args;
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
