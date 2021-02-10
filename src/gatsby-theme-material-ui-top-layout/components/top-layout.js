import "react-notifications-component/dist/theme.css";

import { Typography } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import { MDXProvider } from "@mdx-js/react";
import ThemeTopLayout from "gatsby-theme-material-ui-top-layout/src/components/top-layout";
import React, { useMemo } from "react";
import ReactNotification from "react-notifications-component";

import * as Sentry from "@sentry/gatsby";
import { ApolloProvider } from "@apollo/client";
import client from "../../apollo/client";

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
    </Sentry.ErrorBoundary>
  );
};

const useStyles = makeStyles({
  typography: {
    margin: "revert"
  }
});

export default TopLayout;
