import React from "react";
import { RouteComponentProps } from "@reach/router";
import withAuthentication, { AuthInjectedProps } from "../hocs/withAuthentication";
import ApplicantApplications from "../components/applications/ApplicantApplications";
import { APPLICANT_ROLE } from "../utils/constants";
import NotFoundComponent from "../components/NotFoundComponent";

const Applications: React.FC<RouteComponentProps & AuthInjectedProps> = ({ user }) => {
  return user.role !== APPLICANT_ROLE ? <NotFoundComponent /> : <ApplicantApplications />;
};

export default withAuthentication(Applications);
