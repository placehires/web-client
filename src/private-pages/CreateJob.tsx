import { RouteComponentProps } from "@reach/router";
import React from "react";
import BoxLayout from "../components/BoxLayout";
import CreateJobForm from "../components/jobs/CreateJobForm";
import NotFoundComponent from "../components/NotFoundComponent";
import PageTitle from "../components/PageTitle";
import Pricing from "../components/pricing/Pricing";
import { RECRUITER_ROLE } from "../constants/general";
import withAuthentication, { AuthInjectedProps } from "../hocs/withAuthentication";
import { useValidAccessLevel } from "../hooks/authHooks";
import PrivateLayout from "../layout/PrivateLayout";

const CreateJob: React.FC<RouteComponentProps & AuthInjectedProps> = ({ user }) => {
  const validAccessLevel = useValidAccessLevel();

  return (
    <PrivateLayout>
      {user.role !== RECRUITER_ROLE ? (
        <NotFoundComponent />
        // TODO: handle cancel invalid access case
      ) : !validAccessLevel ? (
        <Pricing title="Select a plan to start creating jobs" />
      ) : (
        <>
          <PageTitle
            title="Create a Job"
            subtitle=" Post a job so others can see it and apply through our matching system"
          />
          <BoxLayout>
            <CreateJobForm />
          </BoxLayout>
        </>
      )}
    </PrivateLayout>
  );
};

export default withAuthentication(CreateJob);
