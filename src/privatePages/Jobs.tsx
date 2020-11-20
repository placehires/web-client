import { Button, Container, Typography } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import { RouteComponentProps } from "@reach/router";
import { Link } from "gatsby";
import React from "react";

import BoxLayout from "../components/BoxLayout";
import JobPreview from "../components/jobs/JobPreview";
import LoadingComponent from "../components/LoadingComponent";
import NotFoundComponent from "../components/NotFoundComponent";
import { APPLICANT_ROLE, RECRUITER_ROLE } from "../constants/general";
import { LAYOUT_PADDING } from "../constants/styles";
import { useRecruiterJobsQuery } from "../generated/graphqlTypes";
import withAuthentication, { AuthInjectedProps } from "../hocs/withAuthentication";
import PrivateLayout from "../layout/PrivateLayout";

interface JobsProps extends RouteComponentProps, AuthInjectedProps {}

const Jobs: React.FC<JobsProps> = ({ user }) => {
  const classes = useStyles();
  const { data, loading, error } = useRecruiterJobsQuery({
    skip: user.role != RECRUITER_ROLE
  });
  if (user.role != RECRUITER_ROLE) return <NotFoundComponent />;

  return (
    <PrivateLayout maxWidth="md" disableHorizontalGuttersMobile>
      {loading ? (
        <LoadingComponent />
      ) : error ? (
        <h1>{error.message}</h1>
      ) : (
        <>
          <Container maxWidth="md" className={classes.container}>
            <Typography component="h1" variant="h4">
              Your Jobs
            </Typography>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              component={Link}
              to="/app/jobs/create"
              className={classes.button}
            >
              Create New
            </Button>
          </Container>
          {data && !data.recruiterJobs.length ? (
            <BoxLayout>
              <Typography variant="h6" align="center">
                This is where your jobs would appear
              </Typography>
            </BoxLayout>
          ) : (
            data.recruiterJobs.map((job) => (
              <JobPreview job={{ ...job, recruiterId: user.uid }} key={job.id} />
            ))
          )}
        </>
      )}
    </PrivateLayout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  container: {
    position: "relative",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: theme.spacing(2)
  },
  button: {
    position: "absolute",
    right: theme.spacing(LAYOUT_PADDING)
  }
}));

export default withAuthentication(Jobs);
