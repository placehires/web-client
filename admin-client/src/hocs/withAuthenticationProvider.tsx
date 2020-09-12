import React, { useEffect, useState } from "react";
import { useHistory, useLocation } from "react-router-dom";
import { auth } from "../services/firebaseService";
import AuthUserContext, { AuthUser } from "../contexts/AuthUserContext";

const withAuthenticationProvider = <P extends object>(WrappedComponent: React.ComponentType<P>) => {
  return (props: P) => {
    const history = useHistory();
    const location = useLocation();
    const [authUser, setAuthUser] = useState<AuthUser>();

    useEffect(() => {
      const unsubscribe = auth.onIdTokenChanged((user) => {
        setAuthUser((prev) => {
          if (user) {
            user.getIdTokenResult(true).then(({ claims }) => {
              const { email, uid, emailVerified, displayName, photoURL } = user;
              setAuthUser({
                email: email as string,
                uid,
                emailVerified,
                displayName: displayName as string,
                photoURL: photoURL as string,
                role: claims.role
              });
            });
            return prev;
          }
          if (prev) history.replace("/login");
          else history.replace("/login", { redirectPath: location.pathname });
        });
      });
      return () => unsubscribe();
    }, [history, location.pathname]);

    return (
      <AuthUserContext.Provider value={authUser}>
        <WrappedComponent {...props} />
      </AuthUserContext.Provider>
    );
  };
};

export default withAuthenticationProvider;
