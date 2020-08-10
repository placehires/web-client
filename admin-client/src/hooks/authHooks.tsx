import { useEffect } from "react";
import { useHistory } from "react-router-dom";
import { auth } from "../services/firebaseService";
import { ADMIN_ROLE } from "../utils/constants";

export const useNoAuth = (redirectPath?: string) => {
  const history = useHistory();

  useEffect(() => {
    const unsubscribe = auth.onIdTokenChanged((user) => {
      if (user) {
        user.getIdTokenResult().then(({ claims }) => {
          if (claims.role === ADMIN_ROLE) history.replace(redirectPath || `/`);
        });
      }
    });
    return () => unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
};
