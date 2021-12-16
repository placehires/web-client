import { makeStyles } from "@matchii-dev/react-component-library";
import { ArrowForwardIos } from "@mui/icons-material";
import {
  AppBar,
  Box,
  Button,
  Collapse,
  Container,
  GlobalStyles,
  Link,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
  useTheme
} from "@mui/material";
import { Theme } from "@mui/material/styles";
import classNames from "classnames";
import { Link as GLink } from "gatsby";
import { IGatsbyImageData } from "gatsby-plugin-image";
import { Squash as Hamburger } from "hamburger-react";
import React from "react";
import { PUBLIC_LINKS } from "../constants/general";
import { LAYOUT_PADDING, TOOLBAR_HEIGHT } from "../constants/styles";
import SiteTitle from "./SiteTitle";

const HEADER_BACKGROUND_COLOR_WITH_IMAGE = "#2c0c54";

const OPTIONS = PUBLIC_LINKS.slice(1);

const DRAWER_OPTIONS = PUBLIC_LINKS.slice(1);

type PublicHeaderProps = {
  image?: IGatsbyImageData;
  backgroundHeight?: number;
  color?: string;
  children?: React.ReactNode;
  pageTitleOnBackground?: string;
  hideXl?: boolean;
  sticky?: boolean;
};

const PublicHeader: React.FC<PublicHeaderProps> = (props) => {
  const [open, setOpen] = React.useState(false);
  const withBackground = !!(props.image || props.pageTitleOnBackground);
  const { classes } = useStyles({ ...props, open, withBackground });
  const theme = useTheme();

  const mainHeaderSection = (
    <Toolbar
      sx={{ bgcolor: "primary.light", py: { md: "0.875rem", xs: 0 }, minHeight: TOOLBAR_HEIGHT }}
    >
      <Container
        disableGutters
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: "text.primary"
        }}
      >
        <Box
          sx={{
            [theme.breakpoints.between("sm", "md")]: {
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)"
            }
          }}
        >
          <SiteTitle />
        </Box>
        <Box
          sx={{
            display: {
              md: "flex",
              xs: "none"
            },
            ml: "1rem",
            alignItems: "center",
            flex: "1 1 0",
            width: "100%"
          }}
        >
          {OPTIONS.map((option) => (
            <Link
              component={GLink}
              to={option.to}
              underline="none"
              color="inherit"
              variant="h6"
              key={option.to}
              sx={{
                px: "1rem",
                color: "text.primary",
                fontSize: "1rem"
              }}
            >
              {option.name}
            </Link>
          ))}
        </Box>
        <Box
          sx={{
            display: {
              sm: "flex",
              xs: "none"
            },
            order: {
              md: "inherit",
              sm: 3
            },
            alignItems: "center"
          }}
        >
          <Button
            color="primary"
            component={GLink}
            to="/signup"
            variant="outlined"
            className={classes.signUp}
          >
            Sign up
          </Button>
          <Button variant="contained" color="primary" component={GLink} to="/login">
            Sign In
          </Button>
        </Box>
        <Box
          sx={{
            display: {
              md: "none",
              sm: "block"
            }
          }}
        >
          <Hamburger
            toggled={open}
            toggle={setOpen}
            size={18}
            label="Matchii Mobile Navigation Drawer Hamburger"
          />
        </Box>
      </Container>
    </Toolbar>
  );

  // const headerChildren = (
  //   <>
  //     {props.pageTitleOnBackground ? (
  //       <div className={classes.pageTitleWrapper}>
  //         <Typography variant="h2" component="h1" className={classes.pageTitle}>
  //           {props.pageTitleOnBackground}
  //         </Typography>
  //       </div>
  //     ) : (
  //       props.children
  //     )}
  //   </>
  // );

  return (
    <>
      <GlobalStyles styles={`body { overflow-y: ${open ? "hidden" : "initial"}; }`} />
      <AppBar
        position={props.sticky ? "sticky" : "static"}
        color="inherit"
        className={classNames(classes.appBar, {
          [classes.hideXl]: props.hideXl
        })}
        elevation={0}
      >
        {mainHeaderSection}
      </AppBar>
      <Collapse in={open} className={classes.drawerWrapper}>
        <div className={classes.drawer}>
          <List className={classes.list} disablePadding>
            {DRAWER_OPTIONS.map((option) => (
              <Link
                component={GLink}
                underline="none"
                color="inherit"
                to={option.to}
                key={option.to}
              >
                <ListItem disableGutters className={classes.listItem}>
                  <ListItemText
                    primary={option.name}
                    primaryTypographyProps={{ variant: "h5", component: "h4" }}
                  />
                  <ListItemIcon className={classes.listIcon}>
                    <ArrowForwardIos />
                  </ListItemIcon>
                </ListItem>
              </Link>
            ))}
          </List>
        </div>
      </Collapse>
    </>
  );
};

const hideMobile = (theme: Theme) => ({
  [theme.breakpoints.down("md")]: {
    display: "none"
  }
});

const useStyles = makeStyles<PublicHeaderProps & { open: boolean; withBackground: boolean }>()(
  (theme, props) => ({
    appBar: {
      color: props.withBackground ? "#fff" : props.color
    },
    toolbar: {
      backgroundColor:
        props.withBackground && props.open ? HEADER_BACKGROUND_COLOR_WITH_IMAGE : "inherit",
      transitionDelay: props.withBackground && props.open ? "0s" : "0.3s"
    },
    backgroundWrapper: {
      height: props.backgroundHeight || props.children ? 500 : 300,
      position: "relative",
      backgroundColor: HEADER_BACKGROUND_COLOR_WITH_IMAGE
    },
    backgroundContent: {
      display: "flex",
      flexDirection: "column",
      height: "100%"
    },
    container: {
      padding: theme.spacing(0, LAYOUT_PADDING),
      fontWeight: 500
    },
    root: {
      display: "flex",
      alignItems: "flex-end"
    },
    menuButton: {
      [theme.breakpoints.up("md")]: {
        display: "none"
      },
      marginLeft: theme.spacing(2)
    },
    title: {
      display: "flex",
      alignItems: "center"
    },
    leftLinks: {
      display: "flex",
      flex: 1,
      padding: theme.spacing(0, 4),
      alignItems: "center",
      ...hideMobile(theme)
    },
    navigationSeparator: {
      margin: theme.spacing(0, 2)
    },
    rightLinks: {
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-end"
    },
    rightTextLink: {
      ...hideMobile(theme)
    },
    signInSignUp: {
      ...hideMobile(theme)
    },
    drawerWrapper: {
      position: "fixed",
      top: TOOLBAR_HEIGHT,
      width: "100%",
      zIndex: 1200
    },
    drawer: {
      color: props.withBackground ? "#fff" : "inherit",
      height: `calc(100vh - ${TOOLBAR_HEIGHT}px)`,
      position: "relative",
      backgroundColor: props.withBackground ? HEADER_BACKGROUND_COLOR_WITH_IMAGE : "#fff"
    },
    mobileSignUpSignIn: {
      display: "flex",
      justifyContent: "space-evenly",
      marginTop: theme.spacing(3)
    },
    list: {
      width: "100%"
    },
    listItem: {
      padding: theme.spacing(2, 0),
      margin: theme.spacing(0, LAYOUT_PADDING),
      borderBottom: `2px solid ${props.withBackground ? "#5c3e7f" : "#e8ebf2"}`,
      width: "initial"
    },
    listIcon: {
      minWidth: "unset",
      color: "inherit"
    },
    signUp: {
      margin: theme.spacing(0, 2)
    },
    pageTitleWrapper: {
      height: `calc(100% - ${TOOLBAR_HEIGHT}px)`,
      flex: 1,
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    },
    pageTitle: {
      marginTop: theme.spacing(-2)
    },
    hideXl: {
      [theme.breakpoints.up(theme.breakpoints.values.lg + 1)]: {
        display: "none"
      }
    }
  })
);

export default PublicHeader;
