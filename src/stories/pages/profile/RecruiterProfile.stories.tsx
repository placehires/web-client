import { Meta, Story } from "@storybook/react";
import React from "react";
import RecruiterProfile, {
  RecruiterProfileProps
} from "../../../components/profile/recruiter/RecruiterProfile";
import AuthUserContext from "../../../contexts/AuthUserContext";
import { Company, CompanyDocument } from "../../../generated/graphqlTypes";
import { ALL_SKILLS } from "../../data/skillsData";

export default {
  title: "Page Components/Profile/RecruiterProfile",
  component: RecruiterProfile,
  args: {
    allSkills: ALL_SKILLS
  }
} as Meta;

const Template: Story<RecruiterProfileProps> = (args) => {
  return (
    <AuthUserContext.Provider value={args.user}>
      <RecruiterProfile {...args} />;
    </AuthUserContext.Provider>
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

export const Empty = Template.bind({});
Empty.parameters = getParams({
  __typename: "Company",
  _id: "61e4b2ed0de83ff3e0e8bec0",
  avatarURL: null,
  backgroundURL: null,
  name: "Recruiter Company",
  overview: null,
  headquarters: null,
  locations: [],
  website: null,
  companySize: 1,
  industryId: "60c112a9f9afc409aeea8233",
  industryName: "Culinary"
});
Empty.args = {
  questionnaireProgress: 0,
  user: {
    email: "recruiter@gmail.com",
    uid: "CUWZVtUlPAQgOQizsYfqiwWdHKn1",
    emailVerified: false,
    displayName: "Recruiter Dude",
    photoURL: null,
    role: "recruiter"
  },
  recruiter: {
    __typename: "Recruiter",
    _id: "CUWZVtUlPAQgOQizsYfqiwWdHKn1",
    avatarURL: null,
    backgroundURL: null,
    firstName: "Recruiter",
    lastName: "Dude",
    summary: null,
    headline: null,
    companyId: "61e4b2ed0de83ff3e0e8bec0",
    industryId: "60c112a9f9afc409aeea8233"
  }
};

export const Filled = Template.bind({});
Filled.parameters = getParams({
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
Filled.args = {
  user: {
    email: "deidara007@gmail.com",
    uid: "Pgay4HqR50YHrJr7hCJ46CtPwgv2",
    emailVerified: true,
    displayName: "Nice Recruiter",
    photoURL:
      "https://firebasestorage.googleapis.com/v0/b/machii-dev.appspot.com/o/users%2FPgay4HqR50YHrJr7hCJ46CtPwgv2%2Fprofile-image.jpg?alt=media&token=23cef0c1-e6dc-4281-ad12-15b9b27ca537",
    role: "recruiter"
  },
  questionnaireProgress: 100,
  recruiter: {
    __typename: "Recruiter",
    _id: "Pgay4HqR50YHrJr7hCJ46CtPwgv2",
    avatarURL:
      "https://firebasestorage.googleapis.com/v0/b/machii-dev.appspot.com/o/users%2FPgay4HqR50YHrJr7hCJ46CtPwgv2%2Fprofile-image.jpg?alt=media&token=23cef0c1-e6dc-4281-ad12-15b9b27ca537",
    backgroundURL: null,
    firstName: "Nice",
    lastName: "Recruiter",
    summary: "Nothing to see here",
    headline: "I recruit only the best",
    companyId: "5fa741e4f644ac24aee860b6",
    industryId: "60c112a9f9afc409aeea8233"
  }
};
