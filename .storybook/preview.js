import { MockedProvider } from "@apollo/client/testing";
import CssBaseline from "@material-ui/core/CssBaseline";
import { createGenerateClassName, StylesProvider, ThemeProvider } from "@material-ui/core/styles";
import { action } from "@storybook/addon-actions";
import { addDecorator } from "@storybook/react";
import React from "react";
import theme from "../src/gatsby-theme-material-ui-top-layout/theme";
import withConfirmDialogProvider from "../src/hocs/providers/app/withConfirmDialogProvider";

// gatsby config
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

// inject theme, adjust generateClassName to always generate same className for snapshot testing
// const generateClassName = (rule, styleSheet) => `${styleSheet.options.classNamePrefix}-${rule.key}`;
const generateClassName = createGenerateClassName();

const StylesDecorator = (storyFn) => (
  <StylesProvider injectFirst generateClassName={generateClassName}>
    <CssBaseline />
    <ThemeProvider theme={theme}>{withConfirmDialogProvider(storyFn)()}</ThemeProvider>
  </StylesProvider>
);

addDecorator(StylesDecorator);

export const parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" },
  apolloClient: {
    MockedProvider
  }
};
