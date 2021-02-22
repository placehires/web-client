import { useLocation } from "@reach/router";
import { navigate } from "gatsby";
import { useContext, useEffect, useRef } from "react";
import { APPLICANT_ROLE, PRIVATE_HOME, RECRUITER_ROLE } from "../constants/general";
import AuthUserContext from "../contexts/AuthUserContext";
import { auth } from "../services/firebaseService";

export const useUser = () => useContext(AuthUserContext);

/**
 * Redirects user to redirectedPath (or private home path) if user is logged in
 * @param redirectPath
 */
export const useAuthRedirect = (redirectPath?: string) => {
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
  }, [redirectPath, location.state?.redirectPath]);
};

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
  const formRef = useRef(null);

  useEffect(() => {
    const updateForm = () => {
      const email = formRef?.current.elements.namedItem("email")?.value;
      const password = formRef?.current.elements.namedItem("password")?.value;
      if (email) setEmail(email);
      if (password) setPassword(password);
    };
    updateForm();
    setTimeout(() => updateForm(), 300);
  }, [formRef, setEmail, setPassword]);

  return formRef;
};
