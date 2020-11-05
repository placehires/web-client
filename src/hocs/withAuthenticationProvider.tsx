import { RouteComponentProps } from "@reach/router";
import { navigate } from "gatsby";
import React, { useEffect, useState } from "react";

import AuthUserContext, { AuthUser } from "../contexts/AuthUserContext";
import { auth } from "../services/firebaseService";

const withAuthenticationProvider = <P extends RouteComponentProps>(
  WrappedComponent: React.ComponentType<P>
) => {
  return (props: P) => {
    const [authUser, setAuthUser] = useState<AuthUser>(null);

    useEffect(() => {
      const unsubscribe = auth.onIdTokenChanged((user) => {
        setAuthUser((prev) => {
          if (user) {
            user.getIdTokenResult(true).then(({ claims }) => {
              const { email, uid, emailVerified, displayName, photoURL } = user;
              setAuthUser({
                email,
                uid,
                emailVerified,
                displayName,
                photoURL,
                role: claims.role
              });
            });
            return prev;
          }
          if (prev) navigate("/login", { replace: true });
          else
            navigate("/login", { state: { redirectPath: props.location.pathname }, replace: true });
        });
      });
      return () => unsubscribe();
    }, []);

    return (
      <AuthUserContext.Provider value={authUser}>
        <WrappedComponent {...props} />
      </AuthUserContext.Provider>
    );
  };
};

export default withAuthenticationProvider;
