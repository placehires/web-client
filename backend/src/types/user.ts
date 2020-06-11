import { APPLICANT_ROLE, RECRUITER_ROLE } from "../utils/constants";

export type User = {
  uid: string;
  role: typeof APPLICANT_ROLE | typeof RECRUITER_ROLE;
  email: string;
  emailVerified: boolean;
  firstName: string;
};
