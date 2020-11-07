import gql from "graphql-tag";

export const APPLICANT_INTRO_FIELDS = gql`
  fragment applicantIntroFields on Applicant {
    id
    firstName
    lastName
    summary
    avatarURL
    headline
    backgroundURL
  }
`;

export const EDUCATION_FIELDS = gql`
  fragment educationFields on Education {
    id
    institution
    degree
    startYear
    endYear
    field
    grade
  }
`;

export const EXPERIENCE_FIELDS = gql`
  fragment experienceFields on Experience {
    id
    companyName
    description
    startDate
    endDate
  }
`;

export const APPLICANT_FIELDS = gql`
  fragment applicantFields on Applicant {
    ...applicantIntroFields
    resumeURL
    seeking
    skills
    jobCategories
    education {
      ...educationFields
    }
    experience {
      ...experienceFields
    }
  }
  ${APPLICANT_INTRO_FIELDS}
  ${EDUCATION_FIELDS}
  ${EXPERIENCE_FIELDS}
`;

export const COMPANY_FIELDS = gql`
  fragment companyFields on Company {
    id
    avatarURL
    backgroundURL
    name
    overview
    headquarters
    locations
    industry
    website
    companySize
  }
`;

export const RECRUITER_FIELDS = gql`
  fragment recruiterFields on Recruiter {
    id
    avatarURL
    backgroundURL
    firstName
    lastName
    summary
    headline
    companyId
  }
`;

export const NOTIFICATION_FIELDS = gql`
  fragment notificationFields on Notification {
    id
    message
    read
    sender
    createdAt
    redirectLink
  }
`;

export const JOB_FIELDS = gql`
  fragment jobFields on Job {
    id
    position
    description
    location
    qualifications
    skills
    positionType
    duration
    yearsOfExperience
  }
`;
