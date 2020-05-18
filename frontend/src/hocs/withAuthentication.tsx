import React, { ComponentType } from "react";
import AuthUserContext, { AuthUser } from "../contexts/AuthUserContext";
import { Subtract } from "utility-types";

export interface AuthInjectedProps {
  user: AuthUser;
}

const withAuthentication = <P extends AuthInjectedProps>(
  WrappedComponent: ComponentType<P>
): ComponentType<Subtract<P, AuthInjectedProps>> => {
  return props => (
    <AuthUserContext.Consumer>
      {authUser => {
        return authUser && <WrappedComponent user={authUser} {...(props as P)} />;
      }}
    </AuthUserContext.Consumer>
  );
};

export default withAuthentication;
