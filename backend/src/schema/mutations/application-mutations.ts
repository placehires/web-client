import { GraphQLNonNull, GraphQLID, GraphQLString } from "graphql";
import Application from "../../models/application";
import ApplicationType from "../types/application-type";
import { APPLICANT_ROLE, RECRUITER_ROLE, APPLICATION_STATUS_DIC } from "../../utils/constants";
import {
  checkUserHasOneOfRoles,
  checkCorrectUser,
  checkRecruiterHasAccessToApplication,
  checkAppHasStatus
} from "../errors";
import { notifyRecruiterOfApplication } from "../../services/queue-service";

const applicationMutations = {
  sendApplication: {
    description: "Send application, change application status to under review",
    type: ApplicationType,
    args: {
      id: { type: GraphQLNonNull(GraphQLID) }
    },
    resolve: async (parent, { id }, { user }) => {
      checkUserHasOneOfRoles(user, [APPLICANT_ROLE]);
      const application = await Application.findById(id);
      if (!application) return null;
      checkCorrectUser(user, application.applicantId);
      application.status = APPLICATION_STATUS_DIC.UNDER_REVIEW;
      await application.save();
      notifyRecruiterOfApplication(application);
      return application;
    }
  },

  removeApplication: {
    type: ApplicationType,
    description: "Remove application, used when applicant decides not to send the application",
    args: {
      id: { type: GraphQLNonNull(GraphQLID) }
    },
    resolve: async (parent, { id }, { user }) => {
      checkUserHasOneOfRoles(user, [APPLICANT_ROLE]);
      const application = await Application.findById(id);
      if (!application) return null;
      checkCorrectUser(user, application.applicantId);
      return Application.findByIdAndRemove(id);
    }
  },

  updateApplicationStatus: {
    type: ApplicationType,
    description: "Update application status accordingly",
    args: {
      id: { type: GraphQLNonNull(GraphQLID) },
      status: { type: GraphQLString }
    },
    resolve: async (parent, { id, status }, { user }) => {
      checkUserHasOneOfRoles(user, [RECRUITER_ROLE]);
      const application = await Application.findById(id);
      await checkRecruiterHasAccessToApplication(user, application);
      return Application.findByIdAndUpdate(id, { status }, { new: true });
    }
  },

  selectForInterview: {
    type: ApplicationType,
    description: "Update application status to selectedForInterview",
    args: {
      id: { type: GraphQLNonNull(GraphQLID) }
    },
    resolve: async (parent, { id }, { user }) => {
      checkUserHasOneOfRoles(user, [RECRUITER_ROLE]);
      const application = await Application.findById(id);
      await checkRecruiterHasAccessToApplication(user, application);
      checkAppHasStatus(application, APPLICATION_STATUS_DIC.UNDER_REVIEW);
      return Application.findByIdAndUpdate(
        id,
        { status: APPLICATION_STATUS_DIC.SELECTED_FOR_INTERVIEW },
        { new: true }
      );
    }
  },

  hireApplicant: {
    type: ApplicationType,
    description: "Update application status to selectedForInterview",
    args: {
      id: { type: GraphQLNonNull(GraphQLID) }
    },
    resolve: async (parent, { id }, { user }) => {
      checkUserHasOneOfRoles(user, [RECRUITER_ROLE]);
      const application = await Application.findById(id);
      await checkRecruiterHasAccessToApplication(user, application);
      checkAppHasStatus(application, APPLICATION_STATUS_DIC.SELECTED_FOR_INTERVIEW);
      // TODO: update job posting active status if number if open positions are specified,
      // update other applicants status to not hired
      return Application.findByIdAndUpdate(
        id,
        { status: APPLICATION_STATUS_DIC.HIRED },
        { new: true }
      );
    }
  }
};

export default applicationMutations;
