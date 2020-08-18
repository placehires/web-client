import { GraphQLNonNull, GraphQLID, GraphQLList, GraphQLString } from "graphql";
import Application from "../../models/application";
import ApplicationType from "../types/application-type";
import { APPLICANT_ROLE, RECRUITER_ROLE } from "../../utils/constants";
import {
  checkCorrectUser,
  checkRecruiterHasAccessToApplication,
  checkHasOneOfRoles
} from "../errors";

const applicationQueries = {
  application: {
    description: "Get a specific job application",
    type: ApplicationType,
    args: {
      id: { type: GraphQLNonNull(GraphQLID) }
    },
    resolve: async (parent, { id }, { user }) => {
      const application = await Application.findById(id);
      if (user.role === APPLICANT_ROLE) checkCorrectUser(user, application.applicantId);
      else await checkRecruiterHasAccessToApplication(user, application);
      return application;
    }
  },

  applicantApplications: {
    description: "Get applications of the applicant",
    type: GraphQLList(ApplicationType),
    resolve: (parent, args, { user }) => {
      checkHasOneOfRoles(user, [APPLICANT_ROLE]);
      return Application.find({ applicantId: user.uid })
        .sort({ _id: -1 })
        .limit(20);
    }
  },

  recruiterApplications: {
    description: "Get all job applications of a job posted by this current recruiter user",
    type: GraphQLList(ApplicationType),
    args: {
      jobId: { type: GraphQLNonNull(GraphQLID) }
    },
    resolve: async (parent, { jobId }, { user }) => {
      checkHasOneOfRoles(user, [RECRUITER_ROLE]);
      return Application.find({ jobId })
        .sort({ _id: -1 })
        .limit(10);
    }
  },

  recruiterApplicationsByStatus: {
    description: "Get all job applications of all jobs of the given status posted by this current recruiter user",
    type: GraphQLList(ApplicationType),
    args: {
      status: { type: GraphQLNonNull(GraphQLString) }
    },
    resolve: async (parent, { status }, { user }) => {
      checkHasOneOfRoles(user, [RECRUITER_ROLE]);
      return Application.find({ status })
          .sort({ _id: -1 })
          .limit(10);
    }
  }
};

export default applicationQueries;
