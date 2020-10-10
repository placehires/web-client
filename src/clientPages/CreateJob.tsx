import { RouteComponentProps } from "@reach/router";
import React from "react";

import CreateJobForm from "../components/jobs/CreateJobForm";
import NotFoundComponent from "../components/NotFoundComponent";
import withAuthentication, { AuthInjectedProps } from "../hocs/withAuthentication";
import { RECRUITER_ROLE } from "../utils/constants";

const CreateJob: React.FC<RouteComponentProps & AuthInjectedProps> = ({ user }) => {
  return user.role === RECRUITER_ROLE ? <CreateJobForm /> : <NotFoundComponent />;
};

export default withAuthentication(CreateJob);
