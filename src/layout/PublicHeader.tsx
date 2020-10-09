import React from "react";
import { Link as GLink } from "gatsby";
import { FluidObject } from "gatsby-image";
import { makeStyles, Theme } from "@material-ui/core/styles";
import {
  Typography,
  Grid,
  Button,
  Link,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Divider,
  IconButton,
  AppBar,
  Toolbar,
  Container
} from "@material-ui/core";
import { ChevronLeft, Menu } from "@material-ui/icons";
import SiteTitle from "./SiteTitle";
import { LAYOUT_PADDING } from "../styles/variables";
import BackgroundImage from "../components/BackgroundImage";

const OPTIONS = [
  {
    name: "Our Story",
    to: "/our-story"
  },
  {
    name: "For Restaurants",
    to: "/restaurants"
  },
  {
    name: "For Applicants",
    to: "/applicants"
  }
];

type PublicHeaderProps = {
  fluidImage?: FluidObject;
  backgroundHeight?: number;
  color?: string;
  children?: React.ReactNode;
  pageTitleOnBackground?: string;
};

const PublicHeader: React.FC<PublicHeaderProps> = (props) => {
  const classes = useStyles(props);
  const [open, setOpen] = React.useState(false);

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  const mainHeaderSection = (
    <Toolbar disableGutters>
      <Container maxWidth="lg" className={classes.container}>
        <Grid container justify="space-between" alignItems="center">
          <Grid item className={classes.title}>
            <SiteTitle />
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
                    className={classes.navigationSeparator}
                  >
                    |
                  </Typography>
                )}
              </div>
            ))}
          </Grid>
          <Grid item className={classes.rightLinks}>
            <Button color="inherit" component={GLink} to="/signup" className={classes.signUp}>
              Sign up
            </Button>
            <Button variant="contained" color="primary" component={GLink} to="/login">
              Sign In
            </Button>
            <IconButton
              color="inherit"
              onClick={handleDrawerOpen}
              edge="start"
              size="medium"
              className={classes.menuButton}
            >
              <Menu />
            </IconButton>
          </Grid>
        </Grid>
      </Container>
    </Toolbar>
  );

  return (
    <>
      <AppBar position="static" color="inherit" className={classes.appBar}>
        {props.fluidImage ? (
          <div className={classes.backgroundWrapper}>
            <BackgroundImage
              fluid={props.fluidImage}
              loading="eager"
              contentClassName={classes.backgroundContent}
              fullHeight
            >
              {mainHeaderSection}
              {props.pageTitleOnBackground ? (
                <div className={classes.pageTitleWrapper}>
                  <Typography variant="h2" className={classes.pageTitle}>
                    {props.pageTitleOnBackground}
                  </Typography>
                </div>
              ) : (
                props.children
              )}
            </BackgroundImage>
          </div>
        ) : (
          mainHeaderSection
        )}
      </AppBar>

      <Drawer variant="persistent" anchor="left" open={open}>
        <div className={classes.drawerHeader}>
          <IconButton onClick={handleDrawerClose} size="medium">
            <ChevronLeft />
          </IconButton>
        </div>
        <Divider />
        <List>
          {OPTIONS.map((option) => (
            <Link component={GLink} underline="none" to={option.to} key={option.to}>
              <ListItem button>
                <ListItemText primary={option.name} />
              </ListItem>
            </Link>
          ))}
        </List>
      </Drawer>
    </>
  );
};

const useStyles = makeStyles<Theme, PublicHeaderProps>((theme: Theme) => ({
  appBar: (props) => ({
    color: props.fluidImage ? "#fff" : props.color
  }),
  backgroundWrapper: (props) => ({
    height: props.backgroundHeight || 500,
    backgroundColor: "black",
    position: "relative",
    "&::before": {
      content: "''",
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundColor: theme.palette.primary.main,
      opacity: 0.33
    }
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
    [theme.breakpoints.down("sm")]: {
      display: "none"
    }
  },
  navigationSeparator: {
    margin: theme.spacing(0, 2)
  },
  rightLinks: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end"
  },
  drawerHeader: {
    display: "flex",
    justifyContent: "flex-end"
  },
  searchBar: {
    width: "25%"
  },
  signUp: {
    margin: theme.spacing(0, 2)
  },
  pageTitleWrapper: {
    height: "100%",
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  pageTitle: {
    marginTop: theme.spacing(-2)
  }
}));

export default PublicHeader;
