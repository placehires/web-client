import { RouteComponentProps } from "@reach/router";
import * as Sentry from "@sentry/gatsby";
import { navigate } from "gatsby";
import React, { useEffect, useState } from "react";
import AuthUserContext, { AuthUser, AuthUserClaims } from "../../../contexts/AuthUserContext";
import { auth } from "../../../services/firebaseService";
import { fromUnixTime, getUnixTime } from "date-fns";

const withAuthenticationProvider = <P extends RouteComponentProps>(
  WrappedComponent: React.ComponentType<P>
) => {
  return (props: P) => {
    const [authUser, setAuthUser] = useState<AuthUser>(null);

    useEffect(() => {
      const unsubscribe = auth.onIdTokenChanged((user) => {
        setAuthUser((prev) => {
          if (user) {
            user.getIdTokenResult(!prev).then(({ claims }) => {
              const { email, uid, emailVerified, displayName, photoURL } = user;
              const userInfo = {
                email,
                uid,
                emailVerified,
                displayName,
                photoURL,
                ...(claims as AuthUserClaims),
                currentPeriodEnd: claims.currentPeriodEnd && fromUnixTime(claims.currentPeriodEnd),
              };
              Sentry.setUser(userInfo);
              setAuthUser(userInfo);
            });
          } else {
            Sentry.setUser(null);
            if (prev) navigate("/login", { replace: true });
            else
              navigate("/login", {
                state: { redirectPath: props.location.pathname },
                replace: true
              });
          }
          return prev;
        });
      });
      return () => unsubscribe();
    }, [props.location.pathname]);

    return (
      <AuthUserContext.Provider value={authUser}>
        <WrappedComponent {...props} />
      </AuthUserContext.Provider>
    );
  };
};

export default withAuthenticationProvider;
