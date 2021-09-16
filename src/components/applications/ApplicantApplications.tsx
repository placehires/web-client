import Box from "@material-ui/core/Box";
import Typography from "@material-ui/core/Typography";
import React from "react";
import { useApplicantMatchedApplicationsQuery } from "../../generated/graphqlHooks";
import BoxLayout from "../BoxLayout";
import LoadingComponent from "../LoadingComponent";
import ApplicationPreview from "./ApplicantApplicationPreivew";

const ApplicantApplications = () => {
  const { data, loading, error } = useApplicantMatchedApplicationsQuery();

  if (loading) return <LoadingComponent />;
  if (error) return <h1>{error.message}</h1>;

  return (
    <>
      <Box textAlign="center" mb={2}>
        <Typography component="h1" variant="h4">
          Your Applications
        </Typography>
      </Box>
      {data && !data.applicantMatchedApplications.length ? (
        <BoxLayout>
          <Typography variant="h6" align="center">
            This is where your applications would appear
          </Typography>
        </BoxLayout>
      ) : (
        data.applicantMatchedApplications.map((application) => (
          <ApplicationPreview application={application} key={application._id} />
        ))
      )}
    </>
  );
};

export default ApplicantApplications;
