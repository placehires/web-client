import gql from "graphql-tag";

export const APPLICANT_APPLICATIONS = gql`
  query ApplicantApplications {
    applicantApplications {
      id
      status
      job {
        id
        position
        location
        company {
          id
          name
          avatarURL
        }
      }
    }
  }
`;

export const RECRUITER_APPLICATIONS = gql`
  query RecruiterApplications($jobId: ID!) {
    recruiterApplications(jobId: $jobId) {
      id
      status
      applicant {
        id
        avatarURL
        firstName
        lastName
      }
    }
  }
`;

export const SEND_APPLICATION = gql`
  mutation SendApplication($id: ID!) {
    sendApplication(id: $id) {
      id
      status
    }
  }
`;

export const REMOVE_APPLICATION = gql`
  mutation RemoveApplication($id: ID!) {
    removeApplication(id: $id) {
      id
    }
  }
`;

export const UPDATE_APPLICATION_STATUS = gql`
  mutation UpdateApplicationStatus($id: ID!, $status: String!) {
    updateApplicationStatus(id: $id, status: $status) {
      id
    }
  }
`;

export const SELECT_FOR_INTERVIEW = gql`
  mutation SelectForInterview($id: ID!) {
    selectForInterview(id: $id) {
      id
    }
  }
`;
