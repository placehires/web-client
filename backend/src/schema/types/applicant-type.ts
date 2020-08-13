import {
  GraphQLObjectType,
  GraphQLNonNull,
  GraphQLID,
  GraphQLList,
  GraphQLString,
  GraphQLInt,
  GraphQLBoolean
} from "graphql";
import { GraphQLURL } from "graphql-scalars";
import { getUser } from "../../services/user-service";
import { GraphQLDate } from "graphql-scalars";

export const experienceFields = {
  companyName: { type: GraphQLNonNull(GraphQLString) },
  description: { type: GraphQLNonNull(GraphQLString) },
  startDate: { type: GraphQLNonNull(GraphQLDate) },
  endDate: { type: GraphQLDate }
};

export const ExperienceType = new GraphQLObjectType({
  name: "Experience",
  description: "Work experience details",
  fields: () => ({
    id: { type: GraphQLNonNull(GraphQLID) },
    ...experienceFields
  })
});

export const projectFieldsTypes = {
  name: { type: GraphQLString },
  description: { type: GraphQLString },
  link: { type: GraphQLURL }
};

export const ProjectType = new GraphQLObjectType({
  name: "Project",
  description: "Project details",
  fields: () => ({
    id: { type: GraphQLNonNull(GraphQLID) },
    ...projectFieldsTypes
  })
});

export const educationFieldsTypes = {
  institution: { type: GraphQLNonNull(GraphQLString) },
  degree: { type: GraphQLNonNull(GraphQLString) },
  startYear: { type: GraphQLNonNull(GraphQLInt) },
  endYear: { type: GraphQLNonNull(GraphQLInt) },
  field: { type: GraphQLNonNull(GraphQLString) },
  grade: { type: GraphQLString }
};

export const EducationType = new GraphQLObjectType({
  name: "Education",
  description: "Education details",
  fields: () => ({
    id: { type: GraphQLNonNull(GraphQLID) },
    ...educationFieldsTypes
  })
});

const ApplicantType = new GraphQLObjectType({
  name: "Applicant",
  description: "An applicant user on the platform",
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
    seeking: { type: GraphQLBoolean },
    headline: { type: GraphQLString },
    summary: { type: GraphQLString },
    experience: {
      type: GraphQLList(ExperienceType),
      resolve: (parent) => parent.experience
    },
    projects: {
      type: GraphQLList(ProjectType),
      resolve: (parent) => parent.projects
    },
    education: {
      type: GraphQLList(EducationType),
      resolve: (parent) => parent.education
    },
    skills: { type: GraphQLList(GraphQLString) },
    jobCategories: { type: GraphQLList(GraphQLString) }
  })
});

export default ApplicantType;
