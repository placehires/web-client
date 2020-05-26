import React from "react";
import StyledFirebaseAuth from "react-firebaseui/StyledFirebaseAuth";
import { createApplicantProfile } from "../../services/authService";
import firebase, { auth } from "../../services/firebaseService";
import "../../styles/firebaseui-styling.global.css";

const uiConfig = {
  signInOptions: [
    firebase.auth.FacebookAuthProvider.PROVIDER_ID,
    firebase.auth.GoogleAuthProvider.PROVIDER_ID
  ],
  callbacks: {
    signInSuccessWithAuthResult: ({ user }) => {
      createApplicantProfile(user);
      return false;
    }
  }
};

const OAuthOptions: React.FC = () => <StyledFirebaseAuth uiConfig={uiConfig} firebaseAuth={auth} />;

export default OAuthOptions;
