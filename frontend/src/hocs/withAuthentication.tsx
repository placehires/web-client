import React, { ComponentType } from "react";
import { Subtract } from "utility-types";
import AuthUserContext, { AuthUser } from "../contexts/AuthUserContext";

export interface AuthInjectedProps {
  user: AuthUser;
}

const withAuthentication = <P extends AuthInjectedProps>(
  WrappedComponent: ComponentType<P>
): ComponentType<Subtract<P, AuthInjectedProps>> => {
  const WithAuthentication = (props: P) => (
    <AuthUserContext.Consumer>
      {(authUser) => {
        return authUser && <WrappedComponent user={authUser} {...props} />;
      }}
    </AuthUserContext.Consumer>
  );

  WithAuthentication.displayName = `withAuthentication(${
    WrappedComponent.displayName || WrappedComponent.name
  }`;
  return WithAuthentication;
};

export default withAuthentication;
