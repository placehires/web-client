import { useEffect } from "react";
import { navigate } from "gatsby";
import { auth } from "../services/firebaseService";

export const useNoAuth = (redirectPath?: string) => {
  useEffect(() => {
    const unsubscribe = auth.onIdTokenChanged((user) => {
      if (user) {
        user.getIdTokenResult().then(({ claims }) => {
          if (claims.role) navigate(redirectPath || `/app/${user.uid}`, { replace: true });
        });
      }
    });
    return () => unsubscribe();
  }, []);
};
