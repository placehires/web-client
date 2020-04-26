import React from "react";
import { RouteComponentProps } from "@reach/router";
import withAuthentication from "../hocs/withAuthentication";
import { RECRUITER_ROLE } from "../utils/constants";
import NotFoundComponent from "../components/NotFoundComponent";
import Box from "@material-ui/core/Box";
import Typography from "@material-ui/core/Typography";
import BoxLayout from "../components/BoxLayout";
import { useQuery } from "@apollo/react-hooks";
import LoadingComponent from "../components/LoadingComponent";
import { RECRUITER_JOBS } from "../apollo/operations/jobOperations";
import JobPreview from "../components/jobs/JobPreview";
import Button from "@material-ui/core/Button";
import Container from "@material-ui/core/Container";
import { makeStyles } from "@material-ui/core/styles";
import { Theme } from "@material-ui/core";
import { Link } from "gatsby";

interface JobsProps extends RouteComponentProps {
  user: any;
}

const Jobs: React.FC<JobsProps> = ({ user }) => {
  if (user.role != RECRUITER_ROLE) return <NotFoundComponent />;
  const { data, loading, error } = useQuery(RECRUITER_JOBS);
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
        data.recruiterJobs.map(job => {
          return <JobPreview job={job} key={job.id} />;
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
