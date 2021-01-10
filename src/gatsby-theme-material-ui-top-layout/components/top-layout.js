import "react-notifications-component/dist/theme.css";

import { ApolloProvider } from "@apollo/client";
import DateFnsUtils from "@date-io/date-fns";
import { Typography } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import { MuiPickersUtilsProvider } from "@material-ui/pickers";
import { MDXProvider } from "@mdx-js/react";
import * as Sentry from "@sentry/gatsby";
import ThemeTopLayout from "gatsby-theme-material-ui-top-layout/src/components/top-layout";
import React, { useMemo } from "react";
import ReactNotification from "react-notifications-component";

import client from "../../apollo/client";
import withGlobalContextProvider from "../../hocs/withGlobalContextProvider";

const TopLayout = ({ children, theme }) => {
  const classes = useStyles();

  const headerComponents = useMemo(() => {
    const result = {};
    Array(6)
      .fill()
      .forEach((_, i) => {
        const curHeader = `h${i + 1}`;
        result[curHeader] = (props) => (
          <Typography
            component={curHeader}
            variant={curHeader}
            className={classes.typography}
            {...props}
          />
        );
      });
    return result;
  }, [classes.typography]);

  return (
    <Sentry.ErrorBoundary>
      <MuiPickersUtilsProvider utils={DateFnsUtils}>
        <ApolloProvider client={client}>
          <ThemeTopLayout theme={theme}>
            <ReactNotification />
            <MDXProvider
              components={{
                ...headerComponents,
                p: (props) => <Typography {...props} className={classes.typography} />
              }}
            >
              {children}
            </MDXProvider>
          </ThemeTopLayout>
        </ApolloProvider>
      </MuiPickersUtilsProvider>
    </Sentry.ErrorBoundary>
  );
};

const useStyles = makeStyles({
  typography: {
    margin: "revert"
  }
});

export default withGlobalContextProvider(TopLayout);
