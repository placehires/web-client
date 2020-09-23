import React from "react";
import { RouteComponentProps } from "@reach/router";
import { Typography, Button, Container } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { Link } from "gatsby";
import { useQuery } from "@apollo/react-hooks";
import BoxLayout from "../components/BoxLayout";
import LoadingComponent from "../components/LoadingComponent";
import { RECRUITER_JOBS } from "../apollo/operations/jobOperations";
import JobPreview from "../components/jobs/JobPreview";
import withAuthentication, { AuthInjectedProps } from "../hocs/withAuthentication";
import { RECRUITER_ROLE } from "../utils/constants";
import NotFoundComponent from "../components/NotFoundComponent";
import { RecruiterJobsQuery } from "../generated/graphqlTypes";

interface JobsProps extends RouteComponentProps, AuthInjectedProps {}

const Jobs: React.FC<JobsProps> = ({ user }) => {
  if (user.role != RECRUITER_ROLE) return <NotFoundComponent />;
  const { data, loading, error } = useQuery<RecruiterJobsQuery>(RECRUITER_JOBS);
  const classes = useStyles();

  if (loading) return <LoadingComponent />;
  if (error) return <h1>{error.message}</h1>;

  return (
    <>
      <Container maxWidth="md" className={classes.container}>
        <Typography component="h1" variant="h4">
          Your Jobs
        </Typography>
        <Container maxWidth="md" className={classes.button}>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            component={Link}
            to="/app/jobs/create"
          >
            Create New
          </Button>
        </Container>
      </Container>
      {data && !data.recruiterJobs.length ? (
        <BoxLayout>
          <Typography variant="h6" align="center">
            This is where your jobs would appear
          </Typography>
        </BoxLayout>
      ) : (
        data.recruiterJobs.map((job) => {
          return <JobPreview job={{ ...job, recruiterId: user.uid }} key={job.id} />;
        })
      )}
    </>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  container: {
    display: "flex",
    justifyContent: "center",
    marginBottom: theme.spacing(2)
  },
  button: {
    display: "flex",
    position: "absolute",
    justifyContent: "flex-end"
  }
}));

export default withAuthentication(Jobs);
