const { GraphQLNonNull, GraphQLID, GraphQLString } = require("graphql");
const Application = require("../../models/application");
const ApplicationType = require("../types/application-type");
const { APPLICANT_ROLE, RECRUITER_ROLE, APPLICATION_STATUS_DIC } = require("../../utils/constants");
const { checkHasOneOfRoles, checkCorrectUser, checkRecruiterHasAccessToApplication } = require("../errors");
const { notifyRecruiterOfApplication } = require("../../services/queue-service");

const applicationMutations = {
  sendApplication: {
    description: "Send application, change application status to under review",
    type: ApplicationType,
    args: {
      id: { type: GraphQLNonNull(GraphQLID) }
    },
    resolve: async (parent, { id }, { user }) => {
      checkHasOneOfRoles(user, [APPLICANT_ROLE]);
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
      checkHasOneOfRoles(user, [APPLICANT_ROLE]);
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
      checkHasOneOfRoles(user, [RECRUITER_ROLE]);
      const application = await Application.findById(id);
      await checkRecruiterHasAccessToApplication(user, application);
      return Application.findByIdAndUpdate(id, { status }, { new: true });
    }
  }
};

module.exports = applicationMutations;
