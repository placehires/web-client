import { Meta, Story } from "@storybook/react";
import React from "react";
import { ApplicationsWithJobViewProps } from "../../../components/applications/ApplicationsWithJobView";
import RecruiterJobs from "../../../components/jobs/RecruiterJobs";
import AuthUserContext from "../../../contexts/AuthUserContext";
import { RecruiterJobsDocument } from "../../../generated/graphqlTypes";
import { AuthInjectedProps } from "../../../hocs/withAuthentication";
import { SINGLE_RECRUITER_JOBS } from "../../data/applicantionsAndJobsData";

export default {
  title: "Page Components/Jobs/RecruiterJobs",
  component: RecruiterJobs,
  args: {
    user: {
      displayName: "Nice Recruiter",
      email: "deidara007@gmail.com",
      uid: "Pgay4HqR50YHrJr7hCJ46CtPwgv2",
      emailVerified: true,
      photoURL: null,
      role: "applicant"
    }
  }
} as Meta;

const Template: Story<ApplicationsWithJobViewProps & AuthInjectedProps> = (args) => {
  return (
    <AuthUserContext.Provider value={args.user}>
      <RecruiterJobs />
    </AuthUserContext.Provider>
  );
};

export const Empty = Template.bind({});

export const Full = Template.bind({});
Full.parameters = {
  apolloClient: {
    mocks: [
      {
        request: {
          query: RecruiterJobsDocument
        },
        result: {
          data: {
            recruiterJobs: SINGLE_RECRUITER_JOBS
          }
        }
      }
    ]
  }
};
