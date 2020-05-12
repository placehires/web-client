const { GraphQLInputObjectType, GraphQLList, GraphQLNonNull, GraphQLID, GraphQLInt, GraphQLBoolean } = require("graphql");
const { GraphQLUpload } = require("graphql-upload");
const uniq = require("lodash/uniq");
const Applicant = require("../../models/applicant");
const ApplicantType = require("../types/applicant-type");
const { DateType, SanitizedStringInput } = require("../types/custom-scalars");
const userService = require("../../services/user-service");
const { APPLICANT_ROLE } = require("../../utils/constants");
const { URLType } = require("../types/custom-scalars");
const { uploadGraphqlFile, getUserBackgroundPath } = require("../../services/storage-service");
const { checkCorrectUser, checkUserEmailVerified, checkHasOneOfRoles } = require("../errors");

const ExperienceInputType = new GraphQLInputObjectType({
  description: "User's work experience details",
  name: "ExperienceInput",
  fields: () => ({
    companyName: { type: GraphQLNonNull(SanitizedStringInput) },
    description: { type: GraphQLNonNull(SanitizedStringInput) },
    startDate: { type: GraphQLNonNull(DateType) },
    endDate: { type: DateType }
  })
});

const ProjectInputType = new GraphQLInputObjectType({
  description: "User's project details",
  name: "ProjectInput",
  fields: () => ({
    name: { type: GraphQLNonNull(SanitizedStringInput) },
    description: { type: GraphQLNonNull(SanitizedStringInput) },
    link: { type: URLType }
  })
});

const EducationInputType = new GraphQLInputObjectType({
  description: "User's education details",
  name: "EducationInput",
  fields: () => ({
    institution: { type: GraphQLNonNull(SanitizedStringInput) },
    degree: { type: GraphQLNonNull(SanitizedStringInput) },
    startYear: { type: GraphQLNonNull(GraphQLInt) },
    endYear: { type: GraphQLNonNull(GraphQLInt) }
  })
});

const applicantMutations = {
  updateApplicant: {
    description: "Update a specific applicant user profile details",
    type: ApplicantType,
    args: {
      id: { type: GraphQLNonNull(GraphQLID) },
      backgroundFile: { type: GraphQLUpload },
      firstName: { type: SanitizedStringInput },
      lastName: { type: SanitizedStringInput },
      summary: { type: SanitizedStringInput },
      experience: { type: GraphQLList(ExperienceInputType) },
      projects: { type: GraphQLList(ProjectInputType) },
      education: { type: GraphQLList(EducationInputType) },
      skills: { type: GraphQLList(SanitizedStringInput) },
      jobCategories: { type: GraphQLList(SanitizedStringInput) }
    },
    resolve: async (parent, args, { user }) => {
      const { id, backgroundFile, skills, ...rest } = args;
      checkCorrectUser(user, id);
      const backgroundURL = await uploadGraphqlFile(backgroundFile, getUserBackgroundPath(id));
      if (backgroundURL) rest.backgroundURL = backgroundURL;
      if (skills) rest.skills = uniq(skills);
      const updated = await Applicant.findByIdAndUpdate(id, rest, { new: true });
      if (updated) {
        const { _id, firstName, lastName } = updated;
        if ("firstName" in rest || "lastName" in rest) {
          userService.updateUser(_id, { displayName: `${firstName} ${lastName}` });
        }
      }
      return updated;
    }
  },

  updateSeekingStatus: {
    description: "Update seeking status of an applicant",
    type: ApplicantType,
    args: {
      seeking: { type: GraphQLNonNull(GraphQLBoolean) }
    },
    resolve: (parent, { seeking }, { user }) => {
      checkHasOneOfRoles(user, [APPLICANT_ROLE]);
      checkUserEmailVerified(user);
      return Applicant.findByIdAndUpdate(user.uid, { seeking }, { new: true });
    }
  }
};

module.exports = applicantMutations;
