import Typography from "@material-ui/core/Typography";
import React from "react";

import { useRecruiterApplicationsQuery } from "../../generated/graphqlTypes";
import BoxLayout from "../BoxLayout";
import LoadingComponent from "../LoadingComponent";
import ApplicationPreview from "./RecruiterApplicationPreview";

type JobApplicationsProps = {
  jobId: string;
};

const JobApplications: React.FC<JobApplicationsProps> = ({ jobId }) => {
  const { data, loading, error } = useRecruiterApplicationsQuery({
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
