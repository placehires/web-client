import React from "react";
import { Router } from "@reach/router";
import Layout from "../layout/Layout";
import Profile from "../clientPages/Profile";
import Application from "../clientPages/Applications";
import Company from "../clientPages/Company";
import CreateJob from "../clientPages/CreateJob";
import Job from "../clientPages/Job";
import Jobs from "../clientPages/Jobs";
import withAuthenticationProvider from "../hocs/withAuthenticationProvider";
import NotFoundComponent from "../components/NotFoundComponent";
import JobApplications from "../clientPages/JobApplications";
import Questionnaire from "../clientPages/Questionnaire";

const App = () => {
  return (
    <Layout signedIn>
      <Router basepath="/app">
        <Application path="/applications" />
        <CreateJob path="/jobs/create" />
        <Jobs path="/jobs" />
        <Job path="/jobs/:jobId" />
        <Questionnaire path="/questionnaire" />
        <JobApplications path="/jobs/:jobId/applications" />
        <Company path="/companies/:cid" />
        <Profile path="/:uid" />
        <Profile path="/" />
        <NotFoundComponent default />
      </Router>
    </Layout>
  );
};

export default withAuthenticationProvider(App);
