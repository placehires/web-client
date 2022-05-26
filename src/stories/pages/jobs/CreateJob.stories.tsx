import { Meta, Story } from "@storybook/react";
import { addDays } from "date-fns";
import React from "react";
import { ApplicationsWithJobViewProps } from "../../../components/applications/ApplicationsWithJobView";
import { RECRUITER_ROLE } from "../../../constants/general";
import AuthUserContext from "../../../contexts/AuthUserContext";
import { SubscriptionPlan } from "../../../generated/graphqlTypes";
import { AuthInjectedProps } from "../../../hocs/withAuthentication";
import CreateJob from "../../../private-pages/CreateJob";

const baseUser = {
  displayName: "Nice Recruiter",
  email: "deidara007@gmail.com",
  uid: "Pgay4HqR50YHrJr7hCJ46CtPwgv2",
  emailVerified: true,
  photoURL: null as string,
  role: RECRUITER_ROLE
} as const;

export default {
  title: "Page Components/Jobs/CreateJob",
  component: CreateJob,
  args: {
    user: baseUser
  },
  parameters: {
    layout: "fullscreen"
  }
} as Meta;

const Template: Story<ApplicationsWithJobViewProps & AuthInjectedProps> = (args) => {
  return (
    <AuthUserContext.Provider value={args.user}>
      <CreateJob />
    </AuthUserContext.Provider>
  );
};

export const Unsubscribed = Template.bind({});

export const ExpiredSubscription = Template.bind({});
ExpiredSubscription.args = {
  user: {
    ...baseUser,
    accessLevel: SubscriptionPlan.Basic,
    currentPeriodEnd: addDays(new Date(), -2)
  }
};

const storyDate = new Date("May 11, 2022 20:57:00");
export const FormPage = Template.bind({});
FormPage.args = {
  user: {
    ...ExpiredSubscription.args.user,
    currentPeriodEnd: addDays(storyDate, 2)
  }
};
FormPage.parameters = {
  date: storyDate
};
