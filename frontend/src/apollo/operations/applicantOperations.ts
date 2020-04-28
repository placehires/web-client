import gql from "graphql-tag";
import { APPLICANT_FIELDS } from "../fragments";

export const APPLICANT = gql`
  query Applicant($id: ID!) {
    applicant(id: $id) {
      ...applicantFields
    }
  }
  ${APPLICANT_FIELDS}
`;

export const UPDATE_INTRO = gql`
  mutation UpdateApplicant(
    $id: ID!
    $firstName: StringType
    $lastName: StringType
    $summary: StringType
    $backgroundFile: Upload
  ) {
    updateApplicant(
      id: $id
      firstName: $firstName
      lastName: $lastName
      summary: $summary
      backgroundFile: $backgroundFile
    ) {
      id
      firstName
      lastName
      summary
      avatarURL
      backgroundURL
    }
  }
`;

export const UPDATE_SKILLS = gql`
  mutation UpdateApplicantSkills($id: ID!, $skills: [StringType]) {
    updateApplicant(id: $id, skills: $skills) {
      id
      skills
    }
  }
`;

export const UPDATE_EXPERIENCES = gql`
  mutation UpdateApplicantExperiences($id: ID!, $experience: [ExperienceInput]) {
    updateApplicant(id: $id, experience: $experience) {
      id
      experience {
        companyName
        startDate
        endDate
        description
      }
    }
  }
`;

export const UPDATE_PROJECTS = gql`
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

export const UPDATE_EDUCATION = gql`
  mutation UpdateApplicantEducation($id: ID!, $education: [EducationInput]) {
    updateApplicant(id: $id, education: $education) {
      id
      education {
        institution
        degree
        startYear
        endYear
      }
    }
  }
`;

export const UPDATE_SEEKING_STATUS = gql`
  mutation UpdateSeekingStatus($seeking: Boolean!) {
      updateSeekingStatus(seeking: $seeking) {
          id
          seeking
      }
  }
`;
