import React from "react";
import { Link } from "gatsby";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { AppBar, Toolbar, Typography, Button } from "@material-ui/core";
import SignedInOptions from "../components/SignedInOptions";
import EmailVerificationBar from "../components/EmailVerificationBar";

type HeaderProps = {
  siteTitle: string;
  signedIn?: boolean;
  noMobileMargin?: boolean;
};

const Header: React.FC<HeaderProps> = ({ siteTitle, signedIn, noMobileMargin }) => {
  const classes = useStyles({ noMobileMargin });

  return (
    <>
      {signedIn && <EmailVerificationBar />}
      <AppBar position="static" className={classes.appBar}>
        <Toolbar>
          <div className={classes.titleWrapper}>
            <Typography variant="h6" className={classes.title} component={Link} to="/app">
              {siteTitle}
            </Typography>
          </div>
          {signedIn ? <SignedInOptions /> : <NotSignedInOptions />}
        </Toolbar>
      </AppBar>
    </>
  );
};

const NotSignedInOptions = () => (
  <>
    <Button hidden color="inherit" component={Link} to="/signup">
      Signup
    </Button>
    <Button hidden color="inherit" component={Link} to="/login">
      Login
    </Button>
  </>
);

type StyleProps = {
  noMobileMargin?: boolean;
};

const useStyles = makeStyles<Theme, StyleProps>((theme: Theme) => ({
  appBar: props =>
    props.noMobileMargin
      ? {
          [theme.breakpoints.up("md")]: {
            marginBottom: props.noMobileMargin ? 0 : theme.spacing(6)
          }
        }
      : {
          marginBottom: props.noMobileMargin ? 0 : theme.spacing(6)
        },
  titleWrapper: {
    flexGrow: 1
  },
  title: {
    fontSize: "2.25rem",
    color: "#fff",
    textDecoration: "none"
  }
}));

export default Header;
