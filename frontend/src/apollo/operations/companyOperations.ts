import gql from "graphql-tag";
import { COMPANY_FIELDS } from "../fragments";

export const COMPANY = gql`
  query company($id: ID!) {
    company(id: $id) {
      ...companyFields
    }
  }
  ${COMPANY_FIELDS}
`;

export const UPDATE_COMPANY = gql`
  mutation updateCompany(
    $id: ID!
    $name: StringType
    $avatarFile: Upload
    $backgroundFile: Upload
    $overview: StringType
    $headquarters: StringType
    $locations: [StringType]
    $industry: StringType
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
