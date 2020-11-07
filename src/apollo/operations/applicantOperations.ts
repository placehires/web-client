import gql from "graphql-tag";

import {
  APPLICANT_FIELDS,
  APPLICANT_INTRO_FIELDS,
  EDUCATION_FIELDS,
  EXPERIENCE_FIELDS
} from "../fragments";

export const APPLICANT = gql`
  query Applicant($id: ID!) {
    applicant(id: $id) {
      ...applicantFields
    }
  }
  ${APPLICANT_FIELDS}
`;

export const UPDATE_APPLICANT_INTRO = gql`
  mutation UpdateApplicantIntro(
    $id: ID!
    $firstName: String
    $lastName: String
    $summary: String
    $headline: String
    $backgroundFile: Upload
  ) {
    updateApplicant(
      id: $id
      firstName: $firstName
      lastName: $lastName
      summary: $summary
      headline: $headline
      backgroundFile: $backgroundFile
    ) {
      ...applicantIntroFields
    }
  }
  ${APPLICANT_INTRO_FIELDS}
`;

export const UPDATE_APPLICANT_RESUME = gql`
  mutation UpdateApplicantResume($id: ID!, $resumeFile: Upload!) {
    updateApplicant(id: $id, resumeFile: $resumeFile) {
      id
      resumeURL
    }
  }
`;

export const UPDATE_APPLICANT_SKILLS = gql`
  mutation UpdateApplicantSkills($id: ID!, $skills: [String]) {
    updateApplicant(id: $id, skills: $skills) {
      id
      skills
    }
  }
`;

export const UPDATE_APPLICANT_EXPERIENCES = gql`
  mutation UpdateApplicantExperience($id: ID!, $experienceFields: ExperienceInput!) {
    updateApplicantExperience(id: $id, experienceFields: $experienceFields) {
      ...experienceFields
    }
  }
  ${EXPERIENCE_FIELDS}
`;

export const DELETE_APPLICANT_EXPERIENCES = gql`
  mutation DeleteApplicantExperience($id: ID!) {
    deleteApplicantExperience(id: $id) {
      ...experienceFields
    }
  }
  ${EXPERIENCE_FIELDS}
`;

export const ADD_APPLICANT_EDUCATION = gql`
  mutation AddApplicantEducation($educationFields: EducationInput!) {
    addApplicantEducation(educationFields: $educationFields) {
      ...educationFields
    }
  }
  ${EDUCATION_FIELDS}
`;

export const UPDATE_APPLICANT_EDUCATION = gql`
  mutation UpdateApplicantEducation($id: ID!, $educationFields: EducationInput!) {
    updateApplicantEducation(id: $id, educationFields: $educationFields) {
      ...educationFields
    }
  }
  ${EDUCATION_FIELDS}
`;

export const DELETE_APPLICANT_EDUCATION = gql`
  mutation DeleteApplicantEducation($id: ID!) {
    deleteApplicantEducation(id: $id) {
      ...educationFields
    }
  }
  ${EDUCATION_FIELDS}
`;

export const ADD_APPLICANT_EXPERIENCE = gql`
  mutation AddApplicantExperience($experienceFields: ExperienceInput!) {
    addApplicantExperience(experienceFields: $experienceFields) {
      ...experienceFields
    }
  }
  ${EXPERIENCE_FIELDS}
`;

export const UPDATE_SEEKING_STATUS = gql`
  mutation UpdateSeekingStatus($seeking: Boolean!) {
    updateSeekingStatus(seeking: $seeking) {
      id
      seeking
    }
  }
`;

export const UPDATE_APPLICANT_PROJECTS = gql`
  mutation UpdateApplicantProjects($id: ID!, $projects: [ProjectInput]) {
    updateApplicant(id: $id, projects: $projects) {
      id
      projects {
        name
        link
        description
      }
    }
  }
`;
