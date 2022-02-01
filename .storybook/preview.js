import { MockedProvider } from "@apollo/client/testing";
import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import AdapterDateFns from "@mui/lab/AdapterDateFns";
import LocalizationProvider from "@mui/lab/LocalizationProvider";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { LocationProvider } from "@reach/router";
import { action } from "@storybook/addon-actions";
import { addDecorator } from "@storybook/react";
import React from "react";
import { APP_BACKGROUND } from "../src/constants/styles";
import theme from "../src/gatsby-theme-material-ui-top-layout/theme";
import { IndustriesDocument, PositionsDocument } from "../src/generated/graphqlTypes";
import { ALL_POSITIONS } from "../src/stories/data/positionsData";

// Gatsby config
global.___loader = {
  enqueue: () => {},
  hovering: () => {}
};
global.__BASE_PATH__ = "/";
if (window) {
  window.___navigate = (pathname) => {
    action("NavigateTo:")(pathname);
  };
}

export const muiCache = createCache({
  key: "mui",
  prepend: true
});

const StylesDecorator = (storyFn) => (
  <CacheProvider value={muiCache}>
    <LocationProvider>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {storyFn()}
        </ThemeProvider>
      </LocalizationProvider>
    </LocationProvider>
  </CacheProvider>
);

addDecorator(StylesDecorator);

export const parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" },
  backgrounds: {
    default: "app",
    values: [{ name: "app", value: APP_BACKGROUND }]
  },
  apolloClient: {
    MockedProvider,
    mocks: [
      {
        request: {
          query: IndustriesDocument
        },
        result: {
          data: {
            industries: [
              {
                __typename: "Industry",
                _id: "60c112a9f9afc409aeea8233",
                name: "Culinary"
              }
            ]
          }
        }
      },
      {
        request: {
          query: PositionsDocument,
          variables: {
            industry: "60c112a9f9afc409aeea8233"
          }
        },
        result: {
          data: {
            positions: ALL_POSITIONS
          }
        }
      }
    ]
  }
};
