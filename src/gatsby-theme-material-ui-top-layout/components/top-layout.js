import { ApolloProvider } from "@apollo/client";
import * as Sentry from "@sentry/gatsby";
import { domAnimation, LazyMotion } from "framer-motion";
import ThemeTopLayout from "gatsby-theme-material-ui-top-layout/src/components/top-layout";
import React from "react";
import ReactNotification from "react-notifications-component";
import "react-notifications-component/dist/theme.css";
import client from "../../apollo/client";
import MDXProviderWithComponents from "../../components/MDXProviderWithComponents";
import notificationsStyles from "../notificationStyles";
import Helmet from "react-helmet";

const TopLayout = ({ children, theme }) => {

  return (
    <Sentry.ErrorBoundary>
      <Helmet>
        <style>{notificationsStyles(theme)}</style>
      </Helmet>
      <ApolloProvider client={client}>
        <ThemeTopLayout theme={theme}>
          <LazyMotion features={domAnimation}>
            <ReactNotification />
            <MDXProviderWithComponents>{children}</MDXProviderWithComponents>
          </LazyMotion>
        </ThemeTopLayout>
      </ApolloProvider>
    </Sentry.ErrorBoundary>
  );
};

export default TopLayout;
