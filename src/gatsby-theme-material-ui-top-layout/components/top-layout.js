import "react-notifications-component/dist/theme.css";

import { ApolloProvider } from "@apollo/react-hooks";
import DateFnsUtils from "@date-io/date-fns";
import { MuiPickersUtilsProvider } from "@material-ui/pickers";
import ThemeTopLayout from "gatsby-theme-material-ui-top-layout/src/components/top-layout";
import React from "react";
import ReactNotification from "react-notifications-component";

import client from "../../apollo/client";
import withGlobalContextProvider from "../../hocs/withGlobalContextProvider";

const TopLayout = ({ children, theme }) => {
  return (
    <MuiPickersUtilsProvider utils={DateFnsUtils}>
      <ApolloProvider client={client}>
        <ThemeTopLayout theme={theme}>
          <ReactNotification />
          {children}
        </ThemeTopLayout>
      </ApolloProvider>
    </MuiPickersUtilsProvider>
  );
};

export default withGlobalContextProvider(TopLayout);
