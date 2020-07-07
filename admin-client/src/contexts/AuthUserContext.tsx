import React from "react";
import { APPLICANT_ROLE, RECRUITER_ROLE, ADMIN_ROLE } from "../utils/constants";

export type AuthUser = {
  email: string;
  uid: string;
  emailVerified: boolean;
  displayName: string;
  photoURL: string;
  role: typeof APPLICANT_ROLE | typeof RECRUITER_ROLE | typeof ADMIN_ROLE;
};

const AuthUserContext = React.createContext(undefined as AuthUser | undefined);

export default AuthUserContext;
