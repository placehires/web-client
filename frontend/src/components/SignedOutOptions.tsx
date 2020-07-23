import React from "react";
import { Link as GLink } from "gatsby";
import { makeStyles } from "@material-ui/core/styles";
import {
  Typography,
  Grid,
  Button,
  Link,
  Theme,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Divider,
  IconButton,
  AppBar,
  Toolbar
} from "@material-ui/core";
import { Search, ChevronLeft, Menu } from "@material-ui/icons";
import SiteTitle from "./SiteTitle";

const OPTIONS = [
  {
    name: "DISCOVER RESTAURANTS",
    to: "/discover-restaurant"
  },
  {
    name: "ABOUT MATCHII",
    to: "/about"
  },
  {
    name: "HOW IT WORKS",
    to: "/how-it-works"
  },
  {
    name: "OUR TEAM",
    to: "/pricing"
  },
  {
    name: "PRICING",
    to: "/pricing"
  }
];

type SignedOutOptionsProps = {
  siteTitle?: string;
};

const SignedOutOptions: React.FC<SignedOutOptionsProps> = ({ siteTitle }) => {
  const classes = useStyles();
  const options = OPTIONS;
  const [open, setOpen] = React.useState(false);

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  return (
    <>
      <AppBar position="static" color="inherit">
        <Toolbar>
          <Grid container justify="space-between" alignItems="center" spacing={0}>
            <Grid item className={classes.title} lg={1}>
              <IconButton
                color="inherit"
                onClick={handleDrawerOpen}
                edge="start"
                size="medium"
                className={classes.menuButton}
              >
                <Menu />
              </IconButton>

              <SiteTitle siteTitle={siteTitle} />
            </Grid>

            <Grid item lg={6}>
              <div className={classes.leftLinks}>
                {options.map((option, index) => (
                  <React.Fragment key={option.to}>
                    <Link
                      component={GLink}
                      to={option.to}
                      underline="none"
                      color="inherit"
                      variant="subtitle2"
                    >
                      {option.name}
                    </Link>
                    {index == options.length - 1 ? (
                      ""
                    ) : (
                      <Typography variant="caption" color="textSecondary">
                        |
                      </Typography>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </Grid>
            <Grid item lg={1} />
            <Grid item lg={2} className={classes.rightLinks}>
              <Button color="inherit" component={GLink} to="/signup" className={classes.signUp}>
                Sign up
              </Button>
              <Button variant="contained" color="primary" component={GLink} to="/login">
                Sign In
              </Button>
            </Grid>
          </Grid>
        </Toolbar>
      </AppBar>

      <Drawer variant="persistent" anchor="left" open={open}>
        <div className={classes.drawerHeader}>
          <IconButton onClick={handleDrawerClose} size="medium">
            <ChevronLeft />
          </IconButton>
        </div>
        <Divider />
        <List>
          {options.map((option) => (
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

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: "flex",
    alignItems: "flex-end"
  },
  menuButton: {
    [theme.breakpoints.up("lg")]: {
      display: "none"
    }
  },
  title: {
    display: "flex",
    alignItems: "center"
  },
  leftLinks: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    [theme.breakpoints.down("md")]: {
      display: "none"
    }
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

export default SignedOutOptions;
