import { navigate } from "gatsby";
import { useEffect } from "react";

import { auth } from "../services/firebaseService";
import { APPLICANT_ROLE, PRIVATE_HOME, RECRUITER_ROLE } from "../utils/constants";

export const useNoAuth = (redirectPath?: string) => {
  useEffect(() => {
    const unsubscribe = auth.onIdTokenChanged((user) => {
      if (user) {
        user.getIdTokenResult().then(({ claims }) => {
          if (claims.role && (claims.role === APPLICANT_ROLE || claims.role === RECRUITER_ROLE))
            navigate(redirectPath || PRIVATE_HOME, { replace: true });
        });
      }
    });
    return () => unsubscribe();
  }, []);
};
