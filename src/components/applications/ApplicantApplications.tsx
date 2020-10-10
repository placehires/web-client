import { useQuery } from "@apollo/react-hooks";
import Box from "@material-ui/core/Box";
import Typography from "@material-ui/core/Typography";
import React from "react";

import { APPLICANT_APPLICATIONS } from "../../apollo/operations/applicationOperations";
import { ApplicantApplicationsQuery } from "../../generated/graphqlTypes";
import BoxLayout from "../BoxLayout";
import LoadingComponent from "../LoadingComponent";
import ApplicationPreview from "./ApplicantApplicationPreivew";

const ApplicantApplications = () => {
  const { data, loading, error } = useQuery<ApplicantApplicationsQuery>(APPLICANT_APPLICATIONS);

  if (loading) return <LoadingComponent />;
  if (error) return <h1>{error.message}</h1>;

  return (
    <>
      <Box textAlign="center" mb={2}>
        <Typography component="h1" variant="h4">
          Your Applications
        </Typography>
      </Box>
      {data && !data.applicantApplications.length ? (
        <BoxLayout>
          <Typography variant="h6" align="center">
            This is where your applications would appear
          </Typography>
        </BoxLayout>
      ) : (
        data.applicantApplications.map((application) => (
          <ApplicationPreview application={application} key={application.id} />
        ))
      )}
    </>
  );
};

export default ApplicantApplications;
