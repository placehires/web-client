import React from "react";
import Typography from "@material-ui/core/Typography";
import { useQuery } from "@apollo/react-hooks";
import Box from "@material-ui/core/Box";
import { RouteComponentProps } from "@reach/router";
import BoxLayout from "../components/BoxLayout";
import LoadingComponent from "../components/LoadingComponent";
import { RECRUITER_APPLICATIONS } from "../apollo/operations/applicationOperations";
import ApplicationPreview from "../components/applications/RecruiterApplicationPreview";
import { JOB_BASIC } from "../apollo/operations/jobOperations";
import { JobBasicQuery, RecruiterApplicationsQuery } from "../generated/graphqlTypes";

type JobApplicationsProps = RouteComponentProps<{
  jobId: string;
}>;

const JobApplications: React.FC<JobApplicationsProps> = ({ jobId }) => {
  const {
    data: applicationsData,
    loading: applicationsLoading,
    error: applicationsError
  } = useQuery<RecruiterApplicationsQuery>(RECRUITER_APPLICATIONS, {
    variables: { jobId }
  });
  const { data: jobData, loading: jobLoading, error: jobError } = useQuery<JobBasicQuery>(
    JOB_BASIC,
    {
      variables: { id: jobId }
    }
  );
  const loading = applicationsLoading || jobLoading;
  const error = applicationsError || jobError;

  if (loading) return <LoadingComponent />;
  if (error) return <h1>Oops, something went wrong</h1>;

  return (
    <>
      <Box textAlign="center" mb={2}>
        <Typography component="h1" variant="h4">
          {jobData.job.position} | {jobData.job.location}
        </Typography>
      </Box>
      {applicationsData && !applicationsData.recruiterApplications.length ? (
        <BoxLayout>
          <Typography variant="h6" align="center">
            This is where applications would appear
          </Typography>
        </BoxLayout>
      ) : (
        applicationsData.recruiterApplications.map((application) => (
          <ApplicationPreview application={application} key={application.id} />
        ))
      )}
    </>
  );
};

export default JobApplications;
