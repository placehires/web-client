import { Theme, makeStyles } from "@material-ui/core/styles";
import React from "react";

import EmailVerificationBar from "../components/EmailVerificationBar";
import PrivateHeader from "./PrivateHeader";
import PublicHeader from "./PublicHeader";

type HeaderProps = {
  signedIn?: boolean;
  hideXl?: boolean;
};

const Header: React.FC<HeaderProps> = ({ signedIn, hideXl }) => {
  const classes = useStyles();

  return (
    <div className={hideXl ? classes.hideXl : ""}>
      {signedIn ? (
        <>
          <EmailVerificationBar />
          <PrivateHeader />
        </>
      ) : (
        <PublicHeader backgroundHeight={500} />
      )}
    </div>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  hideXl: {
    [theme.breakpoints.up(theme.breakpoints.values.lg + 1)]: {
      display: "none"
    }
  }
}));

export default Header;
