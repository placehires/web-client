import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import { AppBar, Toolbar, Theme } from "@material-ui/core";
import EmailVerificationBar from "../components/EmailVerificationBar";
import SignedInOptions from "../components/SignedInOptions";
import SignedOutOptions from "../components/SignedOutOptions";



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
          
        {signedIn ? (
          <SignedInOptions />
        ) : (
          <SignedOutOptions siteTitle={siteTitle}/>
        )}
     
        </Toolbar>
      </AppBar>

    </>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  toolbar: {}
}));

export default Header;
