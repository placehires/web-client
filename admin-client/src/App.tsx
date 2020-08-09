import React from "react";
import { Switch, Route, Redirect } from "react-router-dom";
import withGlobalContextProvider from "./hocs/withGlobalContextProvider";
import {
  Dashboard,
  Person,
  Notifications,
  Group,
  ReportProblem,
  Feedback
} from "@material-ui/icons";

import Login from "./pages/Login";
import Layout from "./layout/Layout";
import { ROUTES } from "./utils/constants";

const App: React.FC = () => {
  return (
    <Switch>
      <Redirect exact from="/" to="/dashboard" />
      <Route exact path="/login">
        <Login />
      </Route>
      <Layout>
        <Switch>
          {ROUTES.map((prop, key) => (
            <Route path={prop.path} component={prop.component} key={key} />
          ))}
        </Switch>
      </Layout>
    </Switch>
  );
};

export default withGlobalContextProvider(App);
