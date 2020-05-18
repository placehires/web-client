import React from "react";
import { APPLICANT_ROLE } from "../utils/constants";
import { RECRUITER_ROLE } from "../utils/constants";

export type AuthUser = {
  email: string;
  uid: string;
  emailVerified: boolean;
  displayName: string;
  photoURL: string;
  role: typeof APPLICANT_ROLE | typeof RECRUITER_ROLE;
};

const AuthUserContext: React.Context<AuthUser> = React.createContext(null);

export default AuthUserContext;
