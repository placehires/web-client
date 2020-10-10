import "react-notifications-component/dist/theme.css";

import "../styles/global.css";

import { ApolloProvider } from "@apollo/react-hooks";
import MomentUtils from "@date-io/moment";
import { ThemeProvider } from "@material-ui/core/styles";
import { MuiPickersUtilsProvider } from "@material-ui/pickers";
import React from "react";
import Helmet from "react-helmet";
import ReactNotification from "react-notifications-component";

import client from "../apollo/client";
import withGlobalContextProvider from "../hocs/withGlobalContextProvider";
import theme from "../theme";

type TopLayoutProps = {
  children: React.ReactNode;
};

const TopLayout: React.FC<TopLayoutProps> = ({ children }) => {
  return (
    <>
      <Helmet>
        <meta name="viewport" content="minimum-scale=1, initial-scale=1, width=device-width" />
      </Helmet>
      <ThemeProvider theme={theme}>
        <MuiPickersUtilsProvider utils={MomentUtils}>
          <ReactNotification />
          <ApolloProvider client={client}>{children}</ApolloProvider>
        </MuiPickersUtilsProvider>
      </ThemeProvider>
    </>
  );
};

export default withGlobalContextProvider(TopLayout);
