import React from "react";
import { Switch, Route } from "react-router-dom";
import withGlobalContextProvider from "./hocs/withGlobalContextProvider";
import Login from "./pages/Login";

const App: React.FC = () => {
  return (
    <Switch>
      <Route exact path={"/login"}>
        <Login />
      </Route>
      <Route>{/*<Dashboard />*/}</Route>
    </Switch>
  );
};

export default withGlobalContextProvider(App);
