const { ForbiddenError } = require("apollo-server-express");
const { GraphQLList, GraphQLNonNull, GraphQLID, GraphQLInt } = require("graphql");
const { GraphQLUpload } = require("graphql-upload");
const Company = require("../../models/company");
const Recruiter = require("../../models/recruiter");
const CompanyType = require("../types/company-type");
const { SanitizedStringInput, URLType } = require("../types/custom-scalars");
const {
  uploadGraphqlFile,
  getCompanyProfilePath,
  getCompanyBackgroundPath
} = require("../../services/storage-service");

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
      if (recruiter.companyId !== id) throw new ForbiddenError("Unauthorized");
      const [avatarURL, backgroundURL] = await Promise.all([
        uploadGraphqlFile(avatarFile, getCompanyProfilePath(id)),
        uploadGraphqlFile(backgroundFile, getCompanyBackgroundPath(id))
      ]);
      if (avatarURL) rest.avatarURL = avatarURL;
      if (backgroundURL) rest.backgroundURL = backgroundURL;
      return Company.findByIdAndUpdate(id, { $set: rest }, { new: true });
    }
  }
};

module.exports = companyMutations;
