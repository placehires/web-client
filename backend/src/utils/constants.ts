import HttpStatus from "http-status-codes";

export const APPLICANT_ROLE = "applicant";
export const RECRUITER_ROLE = "recruiter";
export const ADMIN_ROLE = "admin";
export const NOTIFICATION_LIMIT = 20;

export const FIREBASE_ERROR_DIC = {
  "auth/invalid-uid": HttpStatus.CONFLICT,
  "auth/invalid-password": HttpStatus.FORBIDDEN,
  "auth/invalid-email": HttpStatus.BAD_REQUEST,
  "auth/user-not-found": HttpStatus.NOT_FOUND,
  "auth/email-already-exists": HttpStatus.CONFLICT
};

export const APPLICATION_STATUS_DIC = {
  CREATED: "created",
  UNDER_REVIEW: "underReview",
  SELECTED_FOR_INTERVIEW: "selectedForInterview",
  INTERVIEWED: "interviewed",
  HIRED: "hired",
  NO_LONGER_UNDER_CONSIDERATION: "noLongerUnderConsideration"
};

export const POSITION_TYPE_DIC = {
  FULL_TIME: "fullTime",
  PART_TIME: "partTime",
  CONTRACTOR: "contractor",
  INTERN: "intern"
};
