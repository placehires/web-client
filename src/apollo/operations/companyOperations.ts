import gql from "graphql-tag";

import { COMPANY_FIELDS } from "../fragments";

export const COMPANY = gql`
  query Company($id: ID!) {
    company(id: $id) {
      ...companyFields
    }
  }
  ${COMPANY_FIELDS}
`;

export const UPDATE_COMPANY = gql`
  mutation UpdateCompany(
    $id: ID!
    $name: String
    $avatarFile: Upload
    $backgroundFile: Upload
    $overview: String
    $headquarters: String
    $locations: [String]
    $industry: String
    $companySize: Int
    $website: URL
  ) {
    updateCompany(
      id: $id
      name: $name
      avatarFile: $avatarFile
      backgroundFile: $backgroundFile
      overview: $overview
      headquarters: $headquarters
      locations: $locations
      industry: $industry
      website: $website
      companySize: $companySize
    ) {
      ...companyFields
    }
  }
  ${COMPANY_FIELDS}
`;
