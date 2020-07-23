import { GraphQLInputObjectType, GraphQLList, GraphQLNonNull, GraphQLID, GraphQLInt, GraphQLBoolean, GraphQLString } from "graphql";
import { GraphQLUpload } from "graphql-upload";
import uniq from "lodash/uniq";
import Applicant from "../../models/applicant";
import ApplicantType from "../types/applicant-type";
import { DateType } from "../types/custom-scalars";
import * as userService from "../../services/user-service";
import { APPLICANT_ROLE } from "../../utils/constants";
import { URLType } from "../types/custom-scalars";
import { uploadGraphqlFile, getUserBackgroundPath } from "../../services/storage-service";
import { checkCorrectUser, checkUserEmailVerified, checkHasOneOfRoles } from "../errors";

const ExperienceInputType = new GraphQLInputObjectType({
  description: "User's work experience details",
  name: "ExperienceInput",
  fields: () => ({
    companyName: { type: GraphQLNonNull(GraphQLString) },
    description: { type: GraphQLNonNull(GraphQLString) },
    startDate: { type: GraphQLNonNull(DateType) },
    endDate: { type: DateType }
  })
});

const ProjectInputType = new GraphQLInputObjectType({
  description: "User's project details",
  name: "ProjectInput",
  fields: () => ({
    name: { type: GraphQLNonNull(GraphQLString) },
    description: { type: GraphQLNonNull(GraphQLString) },
    link: { type: URLType }
  })
});

const EducationInputType = new GraphQLInputObjectType({
  description: "User's education details",
  name: "EducationInput",
  fields: () => ({
    institution: { type: GraphQLNonNull(GraphQLString) },
    degree: { type: GraphQLNonNull(GraphQLString) },
    startYear: { type: GraphQLNonNull(GraphQLInt) },
    endYear: { type: GraphQLNonNull(GraphQLInt) },
    grade: { type: GraphQLNonNull(GraphQLString) },
    field: { type: GraphQLNonNull(GraphQLString) }
  })
});

const applicantMutations = {
  updateApplicant: {
    description: "Update a specific applicant user profile details",
    type: ApplicantType,
    args: {
      id: { type: GraphQLNonNull(GraphQLID) },
      backgroundFile: { type: GraphQLUpload },
      firstName: { type: GraphQLString },
      lastName: { type: GraphQLString },
      headline: { type: GraphQLString },
      summary: { type: GraphQLString },
      experience: { type: GraphQLList(ExperienceInputType) },
      projects: { type: GraphQLList(ProjectInputType) },
      education: { type: GraphQLList(EducationInputType) },
      skills: { type: GraphQLList(GraphQLString) },
      jobCategories: { type: GraphQLList(GraphQLString) },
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

export default applicantMutations;
