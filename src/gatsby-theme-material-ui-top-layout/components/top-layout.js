import { ApolloProvider } from "@apollo/client";
import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import { MaterialNotification } from "@matchii-dev/react-component-library";
import * as Sentry from "@sentry/gatsby";
import { domAnimation, LazyMotion } from "framer-motion";
import ThemeTopLayout from "gatsby-theme-material-ui-top-layout/src/components/top-layout";
import React from "react";
import client from "../../apollo/client";
import MDXProviderWithComponents from "../../components/MDXProviderWithComponents";

const muiCache = createCache({
  key: "mui",
  prepend: true
});

const TopLayout = ({ children, theme }) => {
  return (
    <Sentry.ErrorBoundary>
      <ApolloProvider client={client}>
        <CacheProvider value={muiCache}>
          <ThemeTopLayout theme={theme}>
            <LazyMotion features={domAnimation}>
              <MaterialNotification theme={theme} />
              <MDXProviderWithComponents>{children}</MDXProviderWithComponents>
            </LazyMotion>
          </ThemeTopLayout>
        </CacheProvider>
      </ApolloProvider>
    </Sentry.ErrorBoundary>
  );
};

export default TopLayout;
