import { Router } from "@reach/router";
import React from "react";

import Application from "../clientPages/Applications";
import Company from "../clientPages/Company";
import CreateJob from "../clientPages/CreateJob";
import Dashboard from "../clientPages/Dashboard";
import Job from "../clientPages/Job";
import Jobs from "../clientPages/Jobs";
import Profile from "../clientPages/Profile";
import Questionnaire from "../clientPages/Questionnaire";
import UpcomingInterviews from "../clientPages/UpcomingInterviews";
import NotFoundComponent from "../components/NotFoundComponent";
import withAuthentication, { AuthInjectedProps } from "../hocs/withAuthentication";
import withAuthenticationProvider from "../hocs/withAuthenticationProvider";
import Layout from "../layout/Layout";

const App: React.FC<AuthInjectedProps> = ({ user }) => {
  return (
    <Layout signedIn>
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
    </Layout>
  );
};

export default withAuthenticationProvider(withAuthentication(App));
