export enum StatusCode {
  CONFLICT = 409,
  TOO_MANY_REQUESTS = 429
}
export const PUBLIC_LINKS = [
  {
    name: "Home",
    to: "/"
  },
  {
    name: "Our Story",
    to: "/our-story"
  },
  {
    name: "For Restaurants",
    to: "/restaurants"
  },
  {
    name: "For Applicants",
    to: "/applicants"
  },
  {
    name: "Articles",
    to: "/articles"
  },
  {
    name: "Covid Recovery Plans",
    to: "/covid-recovery-plans"
  }
];

export const APPLICANT_ROLE = "applicant";

export const RECRUITER_ROLE = "recruiter";

export const PRIVATE_HOME = "/app/dashboard";

export const COMPANY_SIZE_OPTIONS = [
  {
    value: ""
  },
  {
    value: 0,
    label: "1-10"
  },
  {
    value: 1,
    label: "11-50"
  },
  {
    value: 2,
    label: "51-200"
  },
  {
    value: 3,
    label: "201-500"
  },
  {
    value: 4,
    label: "500+"
  }
];

export const SKILL_MAPPING: Record<string, string> = {
  "time management": "SOFTSKILL",
  cooking: "HARDSKILL",
  "asian food": "HARDSKILL"
};

export const APPLICATION_STATUS_VALUES = {
  CREATED: "created",
  UNDER_REVIEW: "underReview",
  SELECTED_FOR_INTERVIEW: "selectedForInterview",
  INTERVIEWED: "interviewed",
  HIRED: "hired",
  NO_LONGER_CONSIDERED: "noLongerUnderConsideration"
};

const {
  CREATED,
  UNDER_REVIEW,
  SELECTED_FOR_INTERVIEW,
  INTERVIEWED,
  HIRED,
  NO_LONGER_CONSIDERED
} = APPLICATION_STATUS_VALUES;

export const RECRUITER_APPLICATION_STATUS_OPTIONS = [
  {
    value: UNDER_REVIEW,
    label: "Under review"
  },
  {
    value: SELECTED_FOR_INTERVIEW,
    label: "Selected For Interview"
  },
  {
    value: INTERVIEWED,
    label: "Interviewed"
  },
  {
    value: HIRED,
    label: "Hired"
  },
  {
    value: NO_LONGER_CONSIDERED,
    label: "No Longer Under Consideration"
  }
];

export const APPLICANT_APPLICATION_STATUS_OPTIONS = [
  {
    value: CREATED,
    label: "Matched"
  },
  {
    value: UNDER_REVIEW,
    label: "Under review"
  },
  {
    value: SELECTED_FOR_INTERVIEW,
    label: "Selected For Interview"
  },
  {
    value: INTERVIEWED,
    label: "Interviewed"
  },
  {
    value: HIRED,
    label: "Hired"
  },
  {
    value: "noLongerUnderConsideration",
    label: "No Longer Under Consideration"
  }
];

export const getProfileImageURL = (uid: string) => `users/${uid}/profile-image.jpg`;
