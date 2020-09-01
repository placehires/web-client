import React from "react";
import Typography from "@material-ui/core/Typography";
import { useQuery } from "@apollo/react-hooks";
import { RouteComponentProps } from "@reach/router";
import BoxLayout from "../BoxLayout";
import LoadingComponent from "../LoadingComponent";
import { RECRUITER_APPLICATIONS } from "../../apollo/operations/applicationOperations";
import ApplicationPreview from "./RecruiterApplicationPreview";
import { RecruiterApplicationsQuery } from "../../generated/graphqlTypes";

type JobApplicationsProps = {
  jobId: string
}

const JobApplications: React.FC<JobApplicationsProps> = ({ jobId }) => {
  const {
    data,
    loading,
    error
  } = useQuery<RecruiterApplicationsQuery>(RECRUITER_APPLICATIONS, {
    variables: { jobId }
  });

  if (loading) return <LoadingComponent />;
  if (error) return <h1>Oops, something went wrong</h1>;

  return (
    <>
      {data && !data.recruiterApplications.length ? (
        <BoxLayout>
          <Typography variant="h6" align="center">
            This is where applications would appear
          </Typography>
        </BoxLayout>
      ) : (
        data.recruiterApplications.map((application) => (
          <ApplicationPreview application={application} key={application.id} />
        ))
      )}
    </>
  );
};

export default JobApplications;
