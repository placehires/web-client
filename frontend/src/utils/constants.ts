export const BUSINESS_LOGIN_IMAGE =
  "https://images.unsplash.com/photo-1507831228884-93d43e81a99d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=932&q=80";
export const OUR_TEAM_IMAGE = "../images/ourTeamImage.jpg";

export const APPLICANT_ROLE = "applicant";

export const RECRUITER_ROLE = "recruiter";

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

// export const SKILL_MAPPING = {
//   SOFTSKILLS: ["time management", "public presentation"],
//   HARDSKILLS: ["asian food", "grill"]
// };

export const SKILL_MAPPING = {
  "time management": "SOFTSKILL",
  "cooking": "HARDSKILL",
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
