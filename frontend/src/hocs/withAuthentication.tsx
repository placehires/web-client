import React from "react";
import AuthUserContext from "../contexts/AuthUserContext";

const withAuthentication = (WrappedComponent: any) => {
  return props => {
    return (
      <AuthUserContext.Consumer>
        {authUser => {
          return authUser && <WrappedComponent user={authUser} {...props} />;
        }}
      </AuthUserContext.Consumer>
    );
  };
};

export default withAuthentication;
