import React from "react";
import { Link as GLink } from "gatsby";
import BackgroundImage, { IFluidObject } from "gatsby-background-image";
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

const OPTIONS = [
  {
    name: "DISCOVER RESTAURANTS",
    to: "/discover-restaurant"
  },
  {
    name: "ABOUT",
    to: "/about"
  },
  {
    name: "HOW IT WORKS",
    to: "/how-it-works"
  },
  {
    name: "OUR TEAM",
    to: "/our-team"
  },
  {
    name: "PRICING",
    to: "/pricing"
  }
];

type PublicHeaderProps = {
  fluidImage?: IFluidObject;
  backgroundHeight?: number;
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
            <IconButton
              color="inherit"
              onClick={handleDrawerOpen}
              edge="start"
              size="medium"
              className={classes.menuButton}
            >
              <Menu />
            </IconButton>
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
                  variant="subtitle2"
                >
                  {option.name}
                </Link>
                {index !== OPTIONS.length - 1 && (
                  <Typography
                    variant="caption"
                    color="textSecondary"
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
          </Grid>
        </Grid>
      </Container>
    </Toolbar>
  );

  return (
    <>
      <AppBar position="static" color="inherit">
        {props.fluidImage ? (
          <BackgroundImage fluid={props.fluidImage} critical className={classes.background}>
            {mainHeaderSection}
          </BackgroundImage>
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
  background: (props) => ({
    height: props.backgroundHeight
  }),
  container: {
    padding: theme.spacing(0, LAYOUT_PADDING)
  },
  root: {
    display: "flex",
    alignItems: "flex-end"
  },
  menuButton: {
    [theme.breakpoints.up("md")]: {
      display: "none"
    }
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
    alignItems: "flex-end",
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
  }
}));

export default PublicHeader;
