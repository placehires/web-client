import React from "react";
import { RouteComponentProps } from "@reach/router";
import withAuthentication from "../hocs/withAuthentication";
import NotFoundComponent from "../components/NotFoundComponent";
import CreateJobForm from "../components/jobs/CreateJobForm";
import { RECRUITER_ROLE } from "../utils/constants";

interface CreateJobProps extends RouteComponentProps {
  user: any;
}

const CreateJob: React.FC<CreateJobProps> = ({ user }) => {
  return user.role === RECRUITER_ROLE ? (
    <CreateJobForm />
  ) : (
    <NotFoundComponent />
  );
};

export default withAuthentication(CreateJob);
