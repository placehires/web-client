import React from "react";
import { addDecorator, configure } from "@storybook/react";
import CssBaseline from "@material-ui/core/CssBaseline";
import { MuiThemeProvider } from "@material-ui/core/styles";
import { StylesProvider } from "@material-ui/styles";
import theme from "../src/theme";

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
