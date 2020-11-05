import gql from "graphql-tag";

import { COMPANY_FIELDS, RECRUITER_FIELDS } from "../fragments";

export const RECRUITER_WITH_COMPANY = gql`
  query RecruiterWithCompany($id: ID!) {
    recruiter(id: $id) {
      ...recruiterFields
      company {
        ...companyFields
      }
    }
  }
  ${RECRUITER_FIELDS}
  ${COMPANY_FIELDS}
`;

export const RECRUITER_WITHOUT_COMPANY = gql`
  query RecruiterWithoutCompany($id: ID!) {
    recruiter(id: $id) {
      ...recruiterFields
    }
  }
  ${RECRUITER_FIELDS}
`;

export const UPDATE_RECRUITER = gql`
  mutation UpdateRecruiter(
    $id: ID!
    $backgroundFile: Upload
    $firstName: String
    $lastName: String
    $headline: String
    $summary: String
  ) {
    updateRecruiter(
      id: $id
      backgroundFile: $backgroundFile
      firstName: $firstName
      lastName: $lastName
      headline: $headline
      summary: $summary
    ) {
      ...recruiterFields
    }
  }
  ${RECRUITER_FIELDS}
`;
