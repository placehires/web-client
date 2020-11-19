import CssBaseline from "@material-ui/core/CssBaseline";
import { MuiThemeProvider } from "@material-ui/core/styles";
import { StylesProvider } from "@material-ui/styles";
import { addDecorator, configure } from "@storybook/react";
import React from "react";
import { action } from "@storybook/addon-actions"

import theme from "../src/gatsby-theme-material-ui-top-layout/theme";

// gatsby config
global.___loader = {
  enqueue: () => {},
  hovering: () => {},
}
global.__BASE_PATH__ = "/"
window.___navigate = pathname => {
  action("NavigateTo:")(pathname)
}

const StylesDecorator = (storyFn) => (
  <StylesProvider injectFirst>
    <CssBaseline />
    <MuiThemeProvider theme={theme}>{storyFn()}</MuiThemeProvider>
  </StylesProvider>
);

addDecorator(StylesDecorator);

export const parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" }
};

