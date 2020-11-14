import { useLocation } from "@reach/router";
import { navigate } from "gatsby";
import { useContext, useEffect, useRef, useState } from "react";

import { APPLICANT_ROLE, PRIVATE_HOME, RECRUITER_ROLE } from "../constants/general";
import AuthUserContext from "../contexts/AuthUserContext";
import { auth } from "../services/firebaseService";

export const useUser = () => useContext(AuthUserContext);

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

/**
 *
 */

/**
 * Hook for email password autofill bug fix (when autofill doesn't fire onChange event).
 * Email and password fields must have input names: email, password
 * @param setEmail Function to set controlled email value
 * @param setPassword Function to set controlled password value
 * @return formRef Ref to form with email and password
 */
export const useEmailPasswordAutofillRef = (
  setEmail: (email: string) => void,
  setPassword: (password: string) => void
) => {
  const [autoFilled, setAutoFilled] = useState(false);
  const formRef = useRef(null);

  useEffect(() => {
    const email = formRef?.current.elements.namedItem("email")?.value;
    const password = formRef?.current.elements.namedItem("password")?.value;
    if (!autoFilled) {
      if (email) setEmail(email);
      if (password) setPassword(password);
      if (email || password) {
        setAutoFilled(true);
      }
    }
  }, [formRef]);

  return formRef;
};
