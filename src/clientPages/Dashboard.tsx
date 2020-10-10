import { RouteComponentProps } from "@reach/router";
import React from "react";

import ApplicantDashboard from "../components/dashboard/ApplicantDashboard";
import RecruiterDashboard from "../components/dashboard/RecruiterDashboard";
import NotFoundComponent from "../components/NotFoundComponent";
import withAuthentication, { AuthInjectedProps } from "../hocs/withAuthentication";
import { APPLICANT_ROLE, RECRUITER_ROLE } from "../utils/constants";

const Applications: React.FC<RouteComponentProps & AuthInjectedProps> = ({ user }) => {
  return user.role === APPLICANT_ROLE ? (
    <ApplicantDashboard />
  ) : user.role === RECRUITER_ROLE ? (
    <RecruiterDashboard />
  ) : (
    <NotFoundComponent />
  );
};

export default withAuthentication(Applications);
