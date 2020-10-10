import gql from "graphql-tag";

import { JOB_FIELDS } from "../fragments";

export const JOB_BASIC = gql`
  query JobBasic($id: ID!) {
    job(id: $id) {
      id
      position
      location
    }
  }
`;

export const JOB_WITH_COMPANY = gql`
  query JobWithCompany($id: ID!) {
    job(id: $id) {
      ...jobFields
      company {
        id
        avatarURL
        backgroundURL
        name
      }
      recruiterId
    }
  }
  ${JOB_FIELDS}
`;

export const CREATE_JOB = gql`
  mutation CreateJob(
    $position: String
    $description: String
    $location: String
    $qualifications: [String]
    $skills: [String]
    $positionType: String
    $duration: Int
    $yearsOfExperience: Int
  ) {
    createJob(
      position: $position
      description: $description
      location: $location
      qualifications: $qualifications
      skills: $skills
      positionType: $positionType
      duration: $duration
      yearsOfExperience: $yearsOfExperience
    ) {
      ...jobFields
    }
  }
  ${JOB_FIELDS}
`;

export const RECRUITER_JOBS = gql`
  query RecruiterJobs {
    recruiterJobs {
      ...jobFields
    }
  }
  ${JOB_FIELDS}
`;
