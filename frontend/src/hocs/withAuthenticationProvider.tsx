import React, { useEffect, useState } from "react";
import { auth } from "../services/firebaseService";
import AuthUserContext from "../contexts/AuthUserContext";
import { navigate } from "gatsby";

const withAuthenticationProvider = (WrappedComponent: any) => {
  return props => {
    const [authUser, setAuthUser] = useState(null);

    useEffect(() => {
      const unsubscribe = auth.onIdTokenChanged(user => {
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
        } else navigate("/login");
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
