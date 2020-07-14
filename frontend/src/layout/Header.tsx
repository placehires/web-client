import React from "react";
import { Link } from "gatsby";
import { makeStyles } from "@material-ui/core/styles";
import { AppBar, Toolbar, Typography, Button, Theme } from "@material-ui/core";
import SignedInOptions from "../components/SignedInOptions";
import EmailVerificationBar from "../components/EmailVerificationBar";

type HeaderProps = {
  siteTitle?: string;
  signedIn?: boolean;
};

const Header: React.FC<HeaderProps> = ({ siteTitle = "Matchii", signedIn }) => {
  const classes = useStyles();

  return (
    <>
      {signedIn && <EmailVerificationBar />}
      <AppBar position="static" color="inherit">
        <Toolbar className={classes.toolbar}>
          <div className={classes.titleWrapper}>
            <Typography
              variant="h6"
              className={classes.title}
              component={Link}
              to="/"
              color="inherit"
            >
              {siteTitle}
            </Typography>
          </div>
          {signedIn ? (
            <SignedInOptions />
          ) : (
            <>
              <Button color="inherit" component={Link} to="/signup" className={classes.signUp}>
                Sign up
              </Button>
              <Button variant="contained" color="primary" component={Link} to="/login">
                Sign In
              </Button>
            </>
          )}
        </Toolbar>
      </AppBar>
    </>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  toolbar: {},
  titleWrapper: {
    flexGrow: 1
  },
  title: {
    fontSize: "2.25rem",
    textDecoration: "none"
  },
  signUp: {
    marginRight: theme.spacing(2)
  }
}));

export default Header;
