import { createMuiTheme, responsiveFontSizes } from "@material-ui/core/styles";
import { TOOLBAR_HEIGHT } from "../constants/styles";

const headerFontFamily = {
  fontFamily: "Raleway"
};

const h5FontWeight = 500;

const pickersIndividualSelected = {
  fontWeight: h5FontWeight,
  "&:focus": {
    fontWeight: h5FontWeight
  }
};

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
      ...headerFontFamily,
      fontSize: "3.75rem",
      fontWeight: 600
    },
    h2: {
      ...headerFontFamily,
      fontSize: "3rem",
      fontWeight: 700
    },
    h3: {
      ...headerFontFamily,
      fontSize: "2.125rem",
      fontWeight: 800
    },
    h4: {
      ...headerFontFamily,
      // h4 responsiveness is manually handled below
      // if this value is changed, changed below too
      fontSize: "1.5rem",
      fontWeight: 800
    },
    h5: {
      ...headerFontFamily,
      fontSize: "1.25rem",
      fontWeight: h5FontWeight
    },
    h6: {
      ...headerFontFamily,
      fontSize: "1rem",
      fontWeight: 600
    },
    subtitle1: {
      ...headerFontFamily,
      fontWeight: 300
    },
    subtitle2: {
      ...headerFontFamily,
      fontWeight: 600
    }
  },
  spacing: (factor) => `${0.5 * factor}rem`,
  overrides: {
    // global css
    MuiCssBaseline: {
      "@global": {
        html: {
          height: "100%"
        },
        body: {
          display: "flex",
          flexDirection: "column",
          minHeight: "100%",
          overflowWrap: "break-word",
          overflowX: "hidden",
          fontSize: "1rem",
          // work around for because height:100% on body is not allowed
          "& #___gatsby": {
            display: "flex",
            flexDirection: "column",
            flex: 1
          },
          "& #gatsby-focus-wrapper": {
            display: "flex",
            flexDirection: "column",
            flex: 1
          }
        }
      }
    },
    // input
    MuiInputBase: {
      input: {
        "&$disabled": {
          cursor: "not-allowed"
        }
      }
    },
    // max-width lg of container
    MuiContainer: {
      maxWidthLg: {
        "@media (min-width:960px)": {
          maxWidth: 1128
        }
      }
    },
    // header toolbar height
    MuiToolbar: {
      regular: {
        minHeight: TOOLBAR_HEIGHT,
        backgroundColor: "inherit",
        boxShadow: "inherit"
      }
    },
    // pickers
    MuiPickersYear: {
      yearSelected: {
        ...pickersIndividualSelected
      }
    },
    MuiPickersMonth: {
      monthSelected: {
        ...pickersIndividualSelected
      }
    }
  }
});

theme = responsiveFontSizes(theme);
// manually handle h4 responsiveness
theme.typography.h4 = {
  ...theme.typography.h4,
  "@media (min-width:600px)": {
    fontSize: "1.3118rem"
  },
  "@media (min-width:960px)": {
    fontSize: "1.5rem"
  },
  "@media (min-width:1280px)": {
    fontSize: "1.5rem"
  }
};

export const blogTheme = createMuiTheme(
  {
    typography: {
      body1: {
        [theme.breakpoints.up("sm")]: {
          fontSize: "1.125rem",
          fontWeight: 300
        },
        [theme.breakpoints.up("md")]: {
          fontSize: "1.25rem"
        }
      }
    }
  },
  theme
);
export default theme;
