import React from "react";
import { RouteComponentProps } from "@reach/router";
import withAuthentication from "../hocs/withAuthentication";
import ApplicantApplications from "../components/applications/ApplicantApplications";
import { APPLICANT_ROLE } from "../utils/constants";
import NotFoundComponent from "../components/NotFoundComponent";

interface ApplicationProps extends RouteComponentProps {
  user: any;
}

const Applications: React.FC<ApplicationProps> = ({ user }) => {
  return user.role !== APPLICANT_ROLE ? (
    <NotFoundComponent />
  ) : (
    <ApplicantApplications />
  );
};

export default withAuthentication(Applications);
