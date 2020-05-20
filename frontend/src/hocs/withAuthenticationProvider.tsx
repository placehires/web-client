import React, { useEffect, useState } from "react";
import { auth } from "../services/firebaseService";
import AuthUserContext from "../contexts/AuthUserContext";
import { navigate } from "gatsby";

const withAuthenticationProvider = (WrappedComponent: React.ComponentType) => {
  return props => {
    const [authUser, setAuthUser] = useState(null);

    useEffect(() => {
      const unsubscribe = auth.onIdTokenChanged(user => {
        setAuthUser(prev => {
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
          } else if (prev) navigate("/login", { replace: true });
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
