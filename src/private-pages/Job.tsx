import { Typography } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { RouteComponentProps } from "@reach/router";
import React from "react";
import JobApplications from "../components/applications/JobApplications";
import BoxLayout from "../components/BoxLayout";
import JobDetails from "../components/jobs/JobDetails";
import LoadingComponent from "../components/LoadingComponent";
import { useJobWithCompanyQuery } from "../generated/graphqlHooks";
import withAuthentication, { AuthInjectedProps } from "../hocs/withAuthentication";
import PrivateLayout from "../layout/PrivateLayout";

type JobPostProps = RouteComponentProps<{
  jobId: string;
}> &
  AuthInjectedProps;

const Job: React.FC<JobPostProps> = ({ jobId, user }) => {
  const classes = useStyles();
  const { data, loading } = useJobWithCompanyQuery({
    variables: { id: jobId }
  });

  const isCurrentUser = user.uid == data?.job?.recruiterId;

  return (
    <PrivateLayout>
      {loading ? (
        <LoadingComponent />
      ) : (
        <BoxLayout>
          <JobDetails job={data.job} company={data.job.company} withCompanyAvatar />
          {isCurrentUser && (
            <>
              <Typography variant="h6" className={classes.subtitle} gutterBottom>
                <strong>Applications</strong>
              </Typography>
              <JobApplications jobId={jobId} />
            </>
          )}
        </BoxLayout>
      )}
    </PrivateLayout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  subtitle: {
    marginTop: theme.spacing(2)
  }
}));

export default withAuthentication(Job);
