const { GraphQLObjectType, GraphQLNonNull, GraphQLID, GraphQLList, GraphQLString, GraphQLInt, GraphQLBoolean } = require("graphql");
const { DateType, URLType } = require("./custom-scalars");
const { getUser } = require("../../services/user-service");

const ExperienceType = new GraphQLObjectType({
  name: "Experience",
  description: "Work experience details",
  fields: () => ({
    companyName: { type: GraphQLNonNull(GraphQLString) },
    description: { type: GraphQLNonNull(GraphQLString) },
    startDate: { type: GraphQLNonNull(DateType) },
    endDate: { type: DateType }
  })
});

const ProjectType = new GraphQLObjectType({
  name: "Project",
  description: "Project details",
  fields: () => ({
    name: { type: GraphQLString },
    description: { type: GraphQLString },
    link: { type: URLType }
  })
});

const EducationType = new GraphQLObjectType({
  name: "Education",
  description: "Education details",
  fields: () => ({
    institution: { type: GraphQLNonNull(GraphQLString) },
    degree: { type: GraphQLNonNull(GraphQLString) },
    startYear: { type: GraphQLNonNull(GraphQLInt) },
    endYear: { type: GraphQLNonNull(GraphQLInt) }
  })
});

const ApplicantType = new GraphQLObjectType({
  name: "Applicant",
  description: "An applicant user on the platform",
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
    seeking: { type: GraphQLBoolean },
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

module.exports = ApplicantType;
