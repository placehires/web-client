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
      {signedIn ? <SignedInOptions /> : <SignedOutOptions siteTitle={siteTitle} />}
    </>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  toolbar: {}
}));

export default Header;
