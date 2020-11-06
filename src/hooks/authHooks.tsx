import { useLocation } from "@reach/router";
import { navigate } from "gatsby";
import { useContext, useEffect } from "react";

import { APPLICANT_ROLE, PRIVATE_HOME, RECRUITER_ROLE } from "../constants/general";
import AuthUserContext from "../contexts/AuthUserContext";
import { auth } from "../services/firebaseService";

export const useNoAuth = (redirectPath?: string) => {
  const location = useLocation() as any;
  useEffect(() => {
    const unsubscribe = auth.onIdTokenChanged((user) => {
      if (user) {
        user.getIdTokenResult().then(({ claims }) => {
          if (claims.role && (claims.role === APPLICANT_ROLE || claims.role === RECRUITER_ROLE))
            navigate(redirectPath || location.state?.redirectPath || PRIVATE_HOME, {
              replace: true
            });
        });
      }
    });
    return () => unsubscribe();
  }, []);
};

export const useUser = () => useContext(AuthUserContext);
