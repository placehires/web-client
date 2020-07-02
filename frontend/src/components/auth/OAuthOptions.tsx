import React, { useState } from "react";
import { Box } from "@material-ui/core";
import { loginWithFacebook, loginWithGoogle } from "../../services/authService";
import OauthButton from "./OauthButton";
import { alertError } from "../../services/notificationService";
import { Divider } from '@material-ui/core';

const OAuthOptions: React.FC = () => {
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

  const orDivider = ({ children }) => {
    return (
      <div className="container">
        <div className="border" />
        <span className="content">
          {children}
        </span>
        <div className="border" />
      </div>
    );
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
      <Divider/>
    </Box>
  );
};

export default OAuthOptions;
