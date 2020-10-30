import { Router } from "@reach/router";
import React from "react";

import Application from "../privatePages/Applications";
import Company from "../privatePages/Company";
import CreateJob from "../privatePages/CreateJob";
import Dashboard from "../privatePages/Dashboard";
import Job from "../privatePages/Job";
import Jobs from "../privatePages/Jobs";
import Profile from "../privatePages/Profile";
import Questionnaire from "../privatePages/Questionnaire";
import UpcomingInterviews from "../privatePages/UpcomingInterviews";
import NotFoundComponent from "../components/NotFoundComponent";
import withAuthentication, { AuthInjectedProps } from "../hocs/withAuthentication";
import withAuthenticationProvider from "../hocs/withAuthenticationProvider";
import PrivateLayout from "../layout/PrivateLayout";

const App: React.FC<AuthInjectedProps> = () => {
  return (
    <Router basepath="/app">
      <Application path="/applications" />
      <Dashboard path="/dashboard" />
      <CreateJob path="/jobs/create" />
      <Jobs path="/jobs" />
      <Job path="/jobs/:jobId" />
      <Questionnaire path="/questionnaire" />
      <UpcomingInterviews path="/upcoming-interviews" />
      <Company path="/companies/:cid" />
      <Profile path="/:uid" />
      <Profile path="/" />
      <NotFoundComponent default />
    </Router>
  );
};

export default withAuthenticationProvider(App);
