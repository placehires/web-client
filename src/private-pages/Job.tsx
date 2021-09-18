import { Button, Container, Typography } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { ChevronLeft, ExpandMore, LocationOn } from "@material-ui/icons";
import { RouteComponentProps } from "@reach/router";
import { navigate } from "gatsby";
import React from "react";
import JobApplications from "../components/applications/JobApplications";
import LoadingComponent from "../components/LoadingComponent";
import NotFoundComponent from "../components/NotFoundComponent";
import { useJobWithCompanyQuery, usePositionBasicQuery } from "../generated/graphqlHooks";
import withAuthentication, { AuthInjectedProps } from "../hocs/withAuthentication";
import PrivateLayout from "../layout/PrivateLayout";
import JobPreviewForm from "../components/jobs/JobPreviewForm";


type JobPostProps = RouteComponentProps<{
  jobId: string;
}> &
  AuthInjectedProps;

const Job: React.FC<JobPostProps> = ({ jobId, user }) => {
  const { data, loading, error } = useJobWithCompanyQuery({
    variables: { id: jobId }
  });
  const classes = useStyles();

  if (loading) return <LoadingComponent />;
  if (error) return <h1>Oops, something went wrong</h1>;

  const isCurrentUser = user.uid == data.job.recruiterId;

  if (!data || !data.job) return <NotFoundComponent />;
  const { positionId, description, location, company, yearsOfExperience, employmentType, language, languageLevel, salary } = data.job;
  const jobFields = {
    positionId,
    employmentType,
    description,
    language,
    languageLevel,
    location,
    salary,
    yearsOfExperience,
  };

  return (
    <PrivateLayout>
      <Container maxWidth="md">
        <Button
          onClick={() => {
            navigate(-1);
          }}
        >
          <Typography className={classes.details}>
            <ChevronLeft /> Back
          </Typography>
        </Button>
      </Container>
        <JobPreviewForm jobProps={jobFields} company={company}></JobPreviewForm>
        {isCurrentUser && (
          <div>
            <Typography variant="subtitle1" className={classes.subtitle}>
              <strong>Applications</strong>
            </Typography>
            <JobApplications jobId={jobId} />
          </div>
        )}
    </PrivateLayout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  title: {
    padding: theme.spacing(0, 3, 2),
    borderBottom: "1px solid #a6a6a6",
    textAlign: "center"
  },
  subtitle: {
    marginTop: theme.spacing(2)
  },
  details: {
    display: "flex",
    alignItems: "center"
  },
}));

export default withAuthentication(Job);
