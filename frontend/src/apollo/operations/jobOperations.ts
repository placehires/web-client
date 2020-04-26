import gql from "graphql-tag";
import { JOB_FIELDS } from "../fragments";

export const JOB_BASIC = gql`
  query job($id: ID!) {
    job(id: $id) {
      id
      position
      location
    }
  }
`;

export const JOB_WITH_COMPANY = gql`
  query job($id: ID!) {
    job(id: $id) {
      ...jobFields
      company {
        id
        avatarURL
        backgroundURL
        name
      }
    }
  }
  ${JOB_FIELDS}
`;

export const CREATE_JOB = gql`
  mutation createJob(
    $position: StringType
    $description: StringType
    $location: StringType
    $qualifications: [StringType]
    $skills: [StringType]
  ) {
    createJob(
      position: $position
      description: $description
      location: $location
      qualifications: $qualifications
      skills: $skills
    ) {
      ...jobFields
    }
  }
  ${JOB_FIELDS}
`;

export const RECRUITER_JOBS = gql`
  query recruiterJobs {
    recruiterJobs {
      ...jobFields
    }
  }
  ${JOB_FIELDS}
`;
