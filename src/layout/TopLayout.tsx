import React from "react";
import Helmet from "react-helmet";
import { ThemeProvider } from "@material-ui/core/styles";
import { MuiPickersUtilsProvider } from "@material-ui/pickers";
import MomentUtils from "@date-io/moment";
import { ApolloProvider } from "@apollo/react-hooks";
import ReactNotification from "react-notifications-component";
import theme from "../theme";
import client from "../apollo/client";
import withGlobalContextProvider from "../hocs/withGlobalContextProvider";
import "react-notifications-component/dist/theme.css";
import "../services/firebaseService";
import "../styles/global.css";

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
