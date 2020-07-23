import gql from "graphql-tag";

export const APPLICANT_FIELDS = gql`
  fragment applicantFields on Applicant {
    id
    avatarURL
    backgroundURL
    firstName
    lastName
    seeking
    summary
    headline
    skills
    jobCategories
    education {
      institution
      degree
      startYear
      endYear
      field
      grade
    }
    experience {
      companyName
      description
      startDate
      endDate
    }
  }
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
