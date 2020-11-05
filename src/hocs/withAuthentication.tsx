import React, { ComponentType } from "react";
import { Subtract } from "utility-types";

import AuthUserContext, { AuthUser } from "../contexts/AuthUserContext";

export interface AuthInjectedProps {
  user: AuthUser;
}

const withAuthentication = <P extends AuthInjectedProps>(WrappedComponent: ComponentType<P>) => {
  const WithAuthentication: React.FC<Subtract<P, AuthInjectedProps>> = (props) => (
    <AuthUserContext.Consumer>
      {(authUser) => {
        return authUser && <WrappedComponent {...(props as P)} user={authUser} />;
      }}
    </AuthUserContext.Consumer>
  );

  WithAuthentication.displayName = `withAuthentication(${
    WrappedComponent.displayName || WrappedComponent.name
  }`;
  return WithAuthentication;
};

export default withAuthentication;
