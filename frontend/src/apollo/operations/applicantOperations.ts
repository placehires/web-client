import gql from "graphql-tag";
import { APPLICANT_FIELDS, APPLICANT_INTRO_FIELDS } from "../fragments";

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

export const UPDATE_APPLICANT_SKILLS = gql`
  mutation UpdateApplicantSkills($id: ID!, $skills: [String]) {
    updateApplicant(id: $id, skills: $skills) {
      id
      skills
    }
  }
`;

export const UPDATE_APPLICANT_EXPERIENCES = gql`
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

export const UPDATE_APPLICANT_EDUCATION = gql`
  mutation UpdateApplicantEducation($id: ID!, $education: [EducationInput]) {
    updateApplicant(id: $id, education: $education) {
      id
      education {
        institution
        degree
        startYear
        endYear
        field
        grade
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
