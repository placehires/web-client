import { useEffect } from "react";
import { auth } from "../services/firebaseService";
import { navigate } from "gatsby";

export const useNoAuth = (redirectPath?: string) => {
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(user => {
      if (user) navigate(redirectPath || `/app/${user.uid}`, { replace: true });
    });
    return () => unsubscribe();
  }, []);
};
