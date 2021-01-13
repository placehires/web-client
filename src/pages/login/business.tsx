import { useLocation } from "@reach/router";
import React from "react";
import LoginPage from "../../components/auth/LoginPage";

const LoginBusiness = () => {
  const { redirectLink } = (useLocation().state as any) || {};

  return <LoginPage business redirectLink={redirectLink} />;
};

export default LoginBusiness;
