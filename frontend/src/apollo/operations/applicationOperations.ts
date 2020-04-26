import gql from "graphql-tag";

export const APPLICANT_APPLICATIONS = gql`
  query applications {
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
  query recruiterApplications($jobId: ID!) {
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
  mutation sendApplication($id: ID!) {
    sendApplication(id: $id) {
      id
      status
    }
  }
`;

export const REMOVE_APPLICATION = gql`
  mutation removeApplication($id: ID!) {
    removeApplication(id: $id) {
      id
    }
  }
`;

export const UPDATE_APPLICATION_STATUS = gql`
  mutation updateApplicationStatus($id: ID!, $status: String!) {
    updateApplicationStatus(id: $id, status: $status) {
      id
    }
  }
`;
