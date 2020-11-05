import CssBaseline from "@material-ui/core/CssBaseline";
import { MuiThemeProvider } from "@material-ui/core/styles";
import { StylesProvider } from "@material-ui/styles";
import { addDecorator, configure } from "@storybook/react";
import React from "react";

import theme from "../src/gatsby-theme-material-ui-top-layout/theme";

const StylesDecorator = (storyFn) => (
  <StylesProvider injectFirst>
    <CssBaseline />
    <MuiThemeProvider theme={theme}>{storyFn()}</MuiThemeProvider>
  </StylesProvider>
);

addDecorator(StylesDecorator);

configure(require.context("../src/stories", true, /\.stories\.js$/), module);

export const parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" }
};
