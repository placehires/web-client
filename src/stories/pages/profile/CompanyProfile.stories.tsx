import { Grid } from "@mui/material";
import { Meta, Story } from "@storybook/react";
import React from "react";
import CompanyProfile, {
  CompanyProfileProps
} from "../../../components/profile/company/CompanyProfile";
import { Company, CompanyDocument } from "../../../generated/graphqlTypes";

export default {
  title: "Page Components/Profile/CompanyProfile",
  component: CompanyProfile
} as Meta;

const Template: Story<CompanyProfileProps> = (args) => {
  return (
    <Grid container spacing={3}>
      <CompanyProfile {...args} />
    </Grid>
  );
};

const getParams = (company: Company) => ({
  apolloClient: {
    mocks: [
      {
        request: {
          query: CompanyDocument,
          variables: {
            id: company._id
          }
        },
        result: {
          data: {
            company
          }
        }
      }
    ]
  }
});

export const EmptyAndCanEdit = Template.bind({});
EmptyAndCanEdit.parameters = getParams({
  __typename: "Company",
  _id: "61e4b2ed0de83ff3e0e8bec0",
  avatarURL: null,
  backgroundURL: null,
  name: "Company Company",
  overview: null,
  headquarters: null,
  locations: [],
  website: null,
  companySize: 1,
  industryId: "60c112a9f9afc409aeea8233",
  industryName: "Culinary"
});
EmptyAndCanEdit.args = {
  cid: "61e4b2ed0de83ff3e0e8bec0",
  canModify: true
};

export const FilledWithoutEdit = Template.bind({});
FilledWithoutEdit.parameters = getParams({
  __typename: "Company",
  _id: "5fa741e4f644ac24aee860b6",
  avatarURL:
    "https://storage.googleapis.com/machii-dev.appspot.com/companies/5fa741e4f644ac24aee860b6/images/profile-image.png?alt=media&token=f9d1b893-f66b-4158-9378-2c812152cb7c",
  backgroundURL: null,
  name: "Chef Company",
  overview: "No donkeys allowed",
  headquarters: "Toronto",
  locations: [],
  website: "https://www.gordonramsay.com/",
  companySize: 4,
  industryId: "60c112a9f9afc409aeea8233",
  industryName: "Culinary"
});
FilledWithoutEdit.args = {
  cid: "5fa741e4f644ac24aee860b6"
};
