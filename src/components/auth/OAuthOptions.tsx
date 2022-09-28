import { Box } from "@mui/material";
import { alertError, makeStyles } from "@placehires/react-component-library";
import React, { useEffect } from "react";
import { dividerWithContent } from "../../constants/styles";
import { handleSignInResult, loginWithFacebook, loginWithGoogle } from "../../services/authService";
import { auth } from "../../services/firebaseService";
import { redirectOnLogin } from "../../utils/browserUtils";
import OauthButton from "./OauthButton";

const OAuthOptions: React.FC = () => {
  const { classes } = useStyles();

  useEffect(() => {
    auth.getRedirectResult().then(async (userCredentials) => {
      await handleSignInResult(userCredentials);
      await redirectOnLogin(userCredentials.user);
    });
  }, []);

  const onFacebookClick = async () => {
    try {
      await loginWithFacebook();
    } catch ({ code }) {
      if (code === "auth/account-exists-with-different-credential") {
        alertError("You have an existing account with different credentials");
      }
    }
  };

  const onGoogleClick = () => {
    return loginWithGoogle();
  };

  return (
    <Box width="100%">
      {/*<OauthButton*/}
      {/*  backgroundColor="#3b5998"*/}
      {/*  providerName="Facebook"*/}
      {/*  iconSrc="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/facebook.svg"*/}
      {/*  color="#fff"*/}
      {/*  onClick={onFacebookClick}*/}
      {/*/>*/}
      <OauthButton
        backgroundColor="#ffffff"
        providerName="Google"
        iconSrc="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
        color="#757575"
        onClick={onGoogleClick}
      />
      <div className={classes.divider}>
        <span>or</span>
      </div>
    </Box>
  );
};

const useStyles = makeStyles()((theme) => ({
  divider: {
    margin: theme.spacing(1, 0, 3),
    ...dividerWithContent(theme)
  }
}));

export default OAuthOptions;
