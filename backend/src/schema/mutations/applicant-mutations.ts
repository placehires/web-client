import {
  GraphQLInputObjectType,
  GraphQLList,
  GraphQLNonNull,
  GraphQLID,
  GraphQLBoolean,
  GraphQLString
} from "graphql";
import { GraphQLUpload } from "graphql-upload";
import uniq from "lodash/uniq";
import Applicant from "../../models/applicant";
import ApplicantType, {
  educationFieldsTypes,
  EducationType,
  experienceFields,
  ExperienceType,
  projectFieldsTypes
} from "../types/applicant-type";
import * as userService from "../../services/user-service";
import { APPLICANT_ROLE } from "../../utils/constants";
import { uploadGraphqlFile, getUserBackgroundPath } from "../../services/storage-service";
import { checkCorrectUser, checkUserEmailVerified, checkUserHasOneOfRoles } from "../errors";

const ExperienceInputType = new GraphQLInputObjectType({
  description: "User's work experience details",
  name: "ExperienceInput",
  fields: () => experienceFields
});

const ProjectInputType = new GraphQLInputObjectType({
  description: "User's project details",
  name: "ProjectInput",
  fields: () => projectFieldsTypes
});

const EducationInputType = new GraphQLInputObjectType({
  description: "User's education details",
  name: "EducationInput",
  fields: () => educationFieldsTypes
});

const applicantMutations = {
  updateApplicant: {
    description:
      "Update a specific applicant user profile details. Only provided fields will be updated",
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
      jobCategories: { type: GraphQLList(GraphQLString) }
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

  addApplicantExperience: {
    description: "Add a new experience record to applicant",
    type: ExperienceType,
    args: {
      experienceFields: { type: GraphQLNonNull(ExperienceInputType) }
    },
    resolve: async (parent, { experienceFields }, { user }) => {
      checkUserHasOneOfRoles(user, [APPLICANT_ROLE]);
      const applicant = await Applicant.findById(user.uid);
      applicant.experience.push(experienceFields);
      await applicant.save();
      return applicant.experience.pop();
    }
  },

  addApplicantEducation: {
    description: "Add a new education record to applicant",
    type: EducationType,
    args: {
      educationFields: { type: GraphQLNonNull(EducationInputType) }
    },
    resolve: async (parent, { educationFields }, { user }) => {
      checkUserHasOneOfRoles(user, [APPLICANT_ROLE]);
      const applicant = await Applicant.findById(user.uid);
      applicant.education.push(educationFields);
      await applicant.save();
      return applicant.education.pop();
    }
  },

  updateApplicantExperience: {
    description: "Update an existing experience record from an applicant",
    type: ExperienceType,
    args: {
      id: { type: GraphQLNonNull(GraphQLID), description: "Experience ID" },
      experienceFields: { type: GraphQLNonNull(ExperienceInputType) }
    },
    resolve: async (parent, { id, ...experienceFields }, { user }) => {
      checkUserHasOneOfRoles(user, [APPLICANT_ROLE]);
      const applicant = await Applicant.findById(user.uid);
      const experience = applicant.experience.id(id);
      if (experience) {
        experience.set(experienceFields);
        await applicant.save();
      }
      return experience;
    }
  },

  updateApplicantEducation: {
    description: "Update an existing education record from an applicant",
    type: EducationType,
    args: {
      id: { type: GraphQLNonNull(GraphQLID), description: "Education ID" },
      educationFields: { type: GraphQLNonNull(EducationInputType) }
    },
    resolve: async (parent, { id, educationFields }, { user }) => {
      checkUserHasOneOfRoles(user, [APPLICANT_ROLE]);
      const applicant = await Applicant.findById(user.uid);
      const education = applicant.education.id(id);
      if (education) {
        education.set(educationFields);
        await applicant.save();
      }
      return education;
    }
  },

  deleteApplicantExperience: {
    description: "Delete an existing experience record from an applicant",
    type: ExperienceType,
    args: {
      id: { type: GraphQLNonNull(GraphQLID), description: "Experience ID" },
    },
    resolve: async (parent, { id }, { user }) => {
      checkUserHasOneOfRoles(user, [APPLICANT_ROLE]);
      const applicant = await Applicant.findById(user.uid);
      const experience = applicant.experience.id(id);
      if (experience) {
        experience.remove();
        await applicant.save();
      }
      return experience;
    }
  },

  deleteApplicantEducation: {
    description: "Delete an existing education record from an applicant",
    type: EducationType,
    args: {
      id: { type: GraphQLNonNull(GraphQLID), description: "Education ID" },
    },
    resolve: async (parent, { id }, { user }) => {
      checkUserHasOneOfRoles(user, [APPLICANT_ROLE]);
      const applicant = await Applicant.findById(user.uid);
      const education = applicant.education.id(id);
      if (education) {
        education.remove();
        await applicant.save();
      }
      return education;
    }
  },

  updateSeekingStatus: {
    description: "Update seeking status of an applicant",
    type: ApplicantType,
    args: {
      seeking: { type: GraphQLNonNull(GraphQLBoolean) }
    },
    resolve: (parent, { seeking }, { user }) => {
      checkUserHasOneOfRoles(user, [APPLICANT_ROLE]);
      checkUserEmailVerified(user);
      return Applicant.findByIdAndUpdate(user.uid, { seeking }, { new: true });
    }
  }
};

export default applicantMutations;
