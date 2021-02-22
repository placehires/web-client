import DateFnsUtils from "@date-io/date-fns";
import { MuiPickersUtilsProvider } from "@material-ui/pickers";
import { Router } from "@reach/router";
import React from "react";
import Helmet from "react-helmet";
import NotFoundComponent from "../components/NotFoundComponent";
import { APP_BACKGROUND } from "../constants/styles";
import { AuthInjectedProps } from "../hocs/withAuthentication";
import withAuthenticationProvider from "../hocs/withAuthenticationProvider";
import withGlobalContextProvider from "../hocs/withGlobalContextProvider";
import Application from "../private-pages/Applications";
import DirectPayment from "../private-pages/checkout/DirectPayment";
import Subscription from "../private-pages/checkout/Subscription";
import Company from "../private-pages/Company";
import CreateJob from "../private-pages/CreateJob";
import Dashboard from "../private-pages/Dashboard";
import Feedback from "../private-pages/Feedback";
import Job from "../private-pages/Job";
import Jobs from "../private-pages/Jobs";
import Profile from "../private-pages/Profile";
import Questionnaire from "../private-pages/Questionnaire";
import UpcomingInterviews from "../private-pages/UpcomingInterviews";

const App: React.FC<AuthInjectedProps> = () => {
  return (
    <MuiPickersUtilsProvider utils={DateFnsUtils}>
      <Helmet>
        <style>{`body { background-color: ${APP_BACKGROUND};`}</style>
      </Helmet>
      <Router basepath="/app">
        <Application path="/applications" />
        <Dashboard path="/dashboard" />
        <CreateJob path="/jobs/create" />
        <Feedback path="/feedback" />
        <Jobs path="/jobs" />
        <Job path="/jobs/:jobId" />
        <Questionnaire path="/questionnaire" />
        <UpcomingInterviews path="/upcoming-interviews" />
        <Company path="/companies/:cid" />
        <Subscription path="/subscribe" />
        <DirectPayment path="/subscribe" />
        <Profile path="/:uid" />
        <Profile path="/" />
        <NotFoundComponent default />
      </Router>
    </MuiPickersUtilsProvider>
  );
};

export default withGlobalContextProvider(withAuthenticationProvider(App));
