import { Box } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import React, { useState } from "react";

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
    <Box mt={2} width="100%">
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
        <span className={classes.dividerText}>or</span>
      </div>
    </Box>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  divider: {
    position: "relative",
    margin: theme.spacing(1, 0, 3),
    textAlign: "center",
    "&::before": {
      position: "absolute",
      top: "50%",
      left: 0,
      width: "100%",
      borderTop: "1px solid #b7c9cc",
      content: "''"
    }
  },
  dividerText: {
    position: "relative",
    zIndex: 1,
    padding: theme.spacing(0, 3),
    background: "#fff"
  }
}));

export default OAuthOptions;
