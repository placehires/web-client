import { Box } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import React, { useState } from "react";
import { dividerWithContent } from "../../constants/styles";
import { loginWithFacebook, loginWithGoogle } from "../../services/authService";
import { alertError } from "../../services/notificationService";
import OauthButton from "./OauthButton";

const OAuthOptions: React.FC = () => {
  const classes = useStyles();
  const [credential, setCredential] = useState();

  const onFacebookClick = async () => {
    try {
      await loginWithFacebook();
    } catch ({ code }) {
      if (code === "auth/account-exists-with-different-credential") {
        alertError("You have an existing account with different credentials");
      }
    }
  };

  const onGoogleClick = async () => {
    return loginWithGoogle();
  };

  return (
    <Box width="100%">
      <OauthButton
        backgroundColor="#3b5998"
        providerName="Facebook"
        iconSrc="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/facebook.svg"
        color="#fff"
        onClick={onFacebookClick}
      />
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

const useStyles = makeStyles((theme: Theme) => ({
  divider: {
    margin: theme.spacing(1, 0, 3),
    ...dividerWithContent(theme)
  }
}));

export default OAuthOptions;
