import { useEffect } from "react";
import { auth } from "../services/firebaseService";
import { navigate } from "gatsby";

export const useNoAuth = () => {
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(user => {
      if (user) navigate(`/app/${user.uid}`);
    });
    return () => unsubscribe();
  }, []);
};
