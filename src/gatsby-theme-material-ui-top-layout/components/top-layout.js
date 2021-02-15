import "react-notifications-component/dist/theme.css";

import { Typography } from "@material-ui/core";
import { MDXProvider } from "@mdx-js/react";
import ThemeTopLayout from "gatsby-theme-material-ui-top-layout/src/components/top-layout";
import React, { useMemo } from "react";
import ReactNotification from "react-notifications-component";

import * as Sentry from "@sentry/gatsby";
import { ApolloProvider } from "@apollo/client";
import client from "../../apollo/client";
import MDXProviderWithComponents from "../../components/MDXProviderWithComponents";

const TopLayout = ({ children, theme }) => {
  return (
    <Sentry.ErrorBoundary>
      <ApolloProvider client={client}>
        <ThemeTopLayout theme={theme}>
          <ReactNotification />
          <MDXProviderWithComponents>{children}</MDXProviderWithComponents>
        </ThemeTopLayout>
      </ApolloProvider>
    </Sentry.ErrorBoundary>
  );
};

export default TopLayout;
