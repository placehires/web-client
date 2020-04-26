const HttpStatus = require("http-status-codes");

module.exports = {
  APPLICANT_ROLE: "applicant",
  RECRUITER_ROLE: "recruiter",
  NOTIFICATION_LIMIT: 20,

  FIREBASE_ERROR_DIC: {
    "auth/invalid-uid": HttpStatus.CONFLICT,
    "auth/invalid-password": HttpStatus.FORBIDDEN,
    "auth/invalid-email": HttpStatus.BAD_REQUEST,
    "auth/user-not-found": HttpStatus.NOT_FOUND,
    "auth/email-already-exists": HttpStatus.CONFLICT
  },

  APPLICATION_STATUS_DIC: {
    CREATED: "created",
    UNDER_REVIEW: "underReview",
    SELECTED_FOR_INTERVIEW: "selectedForInterview",
    INTERVIEWED: "interviewed",
    HIRED: "hired",
    NO_LONGER_UNDER_CONSIDERATION: "noLongerUnderConsideration"
  }
};
