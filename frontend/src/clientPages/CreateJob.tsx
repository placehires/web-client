import React from "react";
import { RouteComponentProps } from "@reach/router";
import withAuthentication, { AuthInjectedProps } from "../hocs/withAuthentication";
import NotFoundComponent from "../components/NotFoundComponent";
import CreateJobForm from "../components/jobs/CreateJobForm";
import { RECRUITER_ROLE } from "../utils/constants";

const CreateJob: React.FC<RouteComponentProps & AuthInjectedProps> = ({ user }) => {
  return user.role === RECRUITER_ROLE ? <CreateJobForm /> : <NotFoundComponent />;
};



export default withAuthentication(CreateJob);
