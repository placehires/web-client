import { useLocation } from "@reach/router";
import React from "react";
import LoginPage from "../../components/auth/LoginPage";

const LoginApplicant = () => {
  const { redirectLink } = (useLocation().state as any) || {};

  return <LoginPage redirectLink={redirectLink} />;
};

export default LoginApplicant;
