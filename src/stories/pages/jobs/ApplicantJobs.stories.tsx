import { Meta, Story } from "@storybook/react";
import React from "react";
import ApplicationsWithJobView, {
  ApplicationsWithJobViewProps
} from "../../../components/applications/ApplicationsWithJobView";
import ApplicantJobs from "../../../components/jobs/ApplicantJobs";
import AuthUserContext from "../../../contexts/AuthUserContext";
import { AuthInjectedProps } from "../../../hocs/withAuthentication";
import { ALL_STATUS_APPLICATIONS } from "../../data/applicantionsAndJobsData";

export default {
  title: "Page Components/Jobs/ApplicantJobs",
  component: ApplicantJobs,
  args: {
    user: {
      email: "minh.hoang1297@gmail.com",
      uid: "ZM79WVfaHoQH0L823hf6B92g4TG2",
      emailVerified: true,
      displayName: "Minh Hoang Nguyen",
      photoURL: null,
      role: "applicant"
    }
  }
} as Meta;

const Template: Story<ApplicationsWithJobViewProps & AuthInjectedProps> = (args) => {
  return (
    <AuthUserContext.Provider value={args.user}>
      <ApplicationsWithJobView
        title="Jobs"
        subtitle="View new job based on your job preferences"
        emptyDataText="This is where new jobs would appear"
        loading={false}
        getNavigationPath={(application) => application.job._id}
        {...args}
      />
    </AuthUserContext.Provider>
  );
};

export const Empty = Template.bind({});

export const Full = Template.bind({});
Full.args = {
  applications: ALL_STATUS_APPLICATIONS
};

export const FullWithStatusShown = Template.bind({});
FullWithStatusShown.args = {
  ...Full.args,
  showApplicationInfo: true
};
