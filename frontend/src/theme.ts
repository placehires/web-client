import { createMuiTheme, responsiveFontSizes } from "@material-ui/core/styles";

let theme = createMuiTheme({
  palette: {
    primary: {
      main: "#4a148c"
    },
    secondary: {
      main: "#8d0982"
    },
    error: {
      main: "#d32f2f"
    },
    background: {
      default: "#fff"
    }
  },
  typography: {
    h1: {
      fontWeight: 400
    },
    h2: {
      fontWeight: 400
    },
    h3: {
      fontWeight: 500
    },
    h4: {
      fontWeight: 500
    },
    h5: {
      fontWeight: 500
    },
    h6: {
      fontWeight: 700
    }
  },
  spacing: (factor) => `${0.5 * factor}rem`,
  overrides: {
    // input
    MuiInputBase: {
      input: {
        "&$disabled": {
          cursor: "not-allowed"
        }
      }
    }
  }
});

theme = responsiveFontSizes(theme);
export default theme;
