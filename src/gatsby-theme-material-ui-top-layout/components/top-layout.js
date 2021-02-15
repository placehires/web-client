import "react-notifications-component/dist/theme.css";

import ThemeTopLayout from "gatsby-theme-material-ui-top-layout/src/components/top-layout";
import React from "react";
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
