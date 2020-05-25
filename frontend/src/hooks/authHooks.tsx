import { useEffect } from "react";
import { auth } from "../services/firebaseService";
import { navigate } from "gatsby";

export const useNoAuth = (redirectPath?: string) => {
  useEffect(() => {
    const unsubscribe = auth.onIdTokenChanged(user => {
      if (user) {
        user.getIdTokenResult().then(({ claims }) => {
          if (claims.role) navigate(redirectPath || `/app/${user.uid}`, { replace: true });
        });
      }
    });
    return () => unsubscribe();
  }, []);
};
