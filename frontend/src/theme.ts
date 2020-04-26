import { createMuiTheme, responsiveFontSizes } from "@material-ui/core/styles";

let theme = createMuiTheme({
  palette: {
    primary: {
      main: "#4a148c"
    },
    secondary: {
      main: "#ad1457"
    },
    error: {
      main: "#d32f2f"
    },
    background: {
      default: "#fff"
    }
  }
});

theme = responsiveFontSizes(theme);

export default theme;
