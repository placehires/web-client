import { MockedProvider } from "@apollo/client/testing";
import CssBaseline from "@mui/material/CssBaseline";
import { StyledEngineProvider, ThemeProvider } from "@mui/material/styles";
import createGenerateClassName from "@mui/styles/createGenerateClassName";
import StylesProvider from "@mui/styles/StylesProvider";
import { action } from "@storybook/addon-actions";
import { addDecorator } from "@storybook/react";
import React from "react";
import theme from "../src/gatsby-theme-material-ui-top-layout/theme";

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

// Inject theme, adjust generateClassName to always generate same className for snapshot testing
// const generateClassName = (rule, styleSheet) => `${styleSheet.options.classNamePrefix}-${rule.key}`;
const generateClassName = createGenerateClassName();

const StylesDecorator = (storyFn) => (
  <StylesProvider injectFirst generateClassName={generateClassName}>
    <CssBaseline />
    <StyledEngineProvider injectFirst>
      <ThemeProvider theme={theme}>{storyFn()}</ThemeProvider>
    </StyledEngineProvider>
  </StylesProvider>
);

addDecorator(StylesDecorator);

export const parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" },
  apolloClient: {
    MockedProvider
  }
};
