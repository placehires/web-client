import CssBaseline from "@material-ui/core/CssBaseline";
import { MuiThemeProvider } from "@material-ui/core/styles";
import { StylesProvider } from "@material-ui/styles";
import { action } from "@storybook/addon-actions";
import { addDecorator, configure } from "@storybook/react";
import React from "react";

import theme from "../src/gatsby-theme-material-ui-top-layout/theme";

// gatsby config
global.___loader = {
  enqueue: () => {},
  hovering: () => {}
};
global.__BASE_PATH__ = "/";
window.___navigate = (pathname) => {
  action("NavigateTo:")(pathname);
};

// inject theme, adjust generateClassName to always generate same className for snapshot testing
const generateClassName = (rule, styleSheet) => `${styleSheet.options.classNamePrefix}-${rule.key}`;

const StylesDecorator = (storyFn) => (
  <StylesProvider injectFirst generateClassName={generateClassName}>
    <CssBaseline />
    <MuiThemeProvider theme={theme}>{storyFn()}</MuiThemeProvider>
  </StylesProvider>
);

addDecorator(StylesDecorator);

export const parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" }
};
