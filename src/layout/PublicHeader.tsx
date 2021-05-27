import {
  AppBar,
  Collapse,
  Container,
  Grid,
  Link,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography
} from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { ArrowForwardIos } from "@material-ui/icons";
import classNames from "classnames";
import { Link as GLink } from "gatsby";
import { IGatsbyImageData } from "gatsby-plugin-image";
import { Squash as Hamburger } from "hamburger-react";
import React from "react";
import Helmet from "react-helmet";
import BackgroundImage from "../components/BackgroundImage";
import { PUBLIC_LINKS } from "../constants/general";
import { LAYOUT_PADDING, TOOLBAR_HEIGHT } from "../constants/styles";
import SiteTitle from "./SiteTitle";

const HEADER_BACKGROUND_COLOR_WITH_IMAGE = "#2c0c54";

const OPTIONS = PUBLIC_LINKS.slice(1, -1);

const RIGHT_LINK = PUBLIC_LINKS.slice(-1);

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
  const classes = useStyles({ ...props, open, withBackground });

  const mainHeaderSection = (
    <Toolbar disableGutters className={classes.toolbar}>
      <Container maxWidth="lg" className={classes.container}>
        <Grid container justify="space-between" alignItems="center">
          <Grid item className={classes.title}>
            <SiteTitle purple={!props.image && !props.pageTitleOnBackground} />
          </Grid>

          <Grid item className={classes.leftLinks}>
            {OPTIONS.map((option, index) => (
              <div key={option.to}>
                <Link
                  component={GLink}
                  to={option.to}
                  underline="none"
                  color="inherit"
                  variant="h6"
                >
                  {option.name}
                </Link>
                {index !== OPTIONS.length - 1 && (
                  <Typography
                    display="inline"
                    color="inherit"
                    variant="h6"
                    component="h4"
                    className={classes.navigationSeparator}
                  >
                    |
                  </Typography>
                )}
              </div>
            ))}
          </Grid>
          <Grid item className={classes.rightLinks}>
            {/*{RIGHT_LINK.map((option) => (*/}
            {/*  <Link*/}
            {/*    key={option.to}*/}
            {/*    component={GLink}*/}
            {/*    to={option.to}*/}
            {/*    underline="none"*/}
            {/*    color="inherit"*/}
            {/*    variant="h6"*/}
            {/*    className={classes.rightTextLink}*/}
            {/*  >*/}
            {/*    {option.name}*/}
            {/*  </Link>*/}
            {/*))}*/}
            <div className={classes.menuButton}>
              <Hamburger
                toggled={open}
                toggle={setOpen}
                size={18}
                label="Matchii Mobile Navigation Drawer Hamburger"
              />
            </div>
          </Grid>
        </Grid>
      </Container>
    </Toolbar>
  );

  const headerChildren = (
    <>
      {props.pageTitleOnBackground ? (
        <div className={classes.pageTitleWrapper}>
          <Typography variant="h2" component="h1" className={classes.pageTitle}>
            {props.pageTitleOnBackground}
          </Typography>
        </div>
      ) : (
        props.children
      )}
    </>
  );

  return (
    <>
      <Helmet>
        <style>{`body { overflow-y: ${open ? "hidden" : "initial"}; }`}</style>
      </Helmet>
      <AppBar
        position={props.sticky ? "sticky" : "static"}
        color="inherit"
        className={classNames(classes.appBar, {
          [classes.hideXl]: props.hideXl
        })}
        elevation={1}
      >
        {withBackground ? (
          <div className={classes.backgroundWrapper}>
            {props.image ? (
              <BackgroundImage
                alt={`Matchii ${props.pageTitleOnBackground || ""} Hero Image`}
                image={props.image}
                loading="eager"
                contentClassName={classes.backgroundContent}
                fullHeight
              >
                {mainHeaderSection}
                {headerChildren}
              </BackgroundImage>
            ) : (
              <>
                {mainHeaderSection}
                {headerChildren}
              </>
            )}
          </div>
        ) : (
          mainHeaderSection
        )}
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
          {/*<div className={classes.mobileSignUpSignIn}>*/}
          {/*  <Button color="inherit" component={GLink} to="/signup" className={classes.signUp}>*/}
          {/*    Sign up*/}
          {/*  </Button>*/}
          {/*  <Button variant="contained" color="primary" component={GLink} to="/login">*/}
          {/*    Sign In*/}
          {/*  </Button>*/}
          {/*</div>*/}
        </div>
      </Collapse>
    </>
  );
};

const hideMobile = (theme: Theme) => ({
  [theme.breakpoints.down("sm")]: {
    display: "none"
  }
});

const useStyles = makeStyles<Theme, PublicHeaderProps & { open: boolean; withBackground: boolean }>(
  (theme: Theme) => ({
    appBar: (props) => ({
      color: props.withBackground ? "#fff" : props.color
    }),
    toolbar: (props) => ({
      backgroundColor:
        props.withBackground && props.open ? HEADER_BACKGROUND_COLOR_WITH_IMAGE : "inherit",
      transitionDelay: props.withBackground && props.open ? "0s" : "0.3s"
    }),
    backgroundWrapper: (props) => ({
      height: props.backgroundHeight || props.children ? 500 : 300,
      position: "relative",
      backgroundColor: HEADER_BACKGROUND_COLOR_WITH_IMAGE
    }),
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
    drawer: (props) => ({
      color: props.withBackground ? "#fff" : "inherit",
      height: `calc(100vh - ${TOOLBAR_HEIGHT}px)`,
      position: "relative",
      backgroundColor: props.withBackground ? HEADER_BACKGROUND_COLOR_WITH_IMAGE : "#fff"
    }),
    mobileSignUpSignIn: {
      display: "flex",
      justifyContent: "space-evenly",
      marginTop: theme.spacing(3)
    },
    list: {
      width: "100%"
    },
    listItem: (props) => ({
      padding: theme.spacing(2, 0),
      margin: theme.spacing(0, LAYOUT_PADDING),
      borderBottom: `2px solid ${props.withBackground ? "#5c3e7f" : "#e8ebf2"}`,
      width: "initial"
    }),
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
