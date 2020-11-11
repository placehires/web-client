import { useQuery } from "@apollo/client";
import { Avatar, Button, Container, Typography } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import { ChevronLeft, ExpandMore, LocationOn } from "@material-ui/icons";
import { RouteComponentProps } from "@reach/router";
import { navigate } from "gatsby";
import React from "react";

import { JOB_WITH_COMPANY } from "../apollo/operations/jobOperations";
import JobApplications from "../components/applications/JobApplications";
import BoxLayout from "../components/BoxLayout";
import ExtendedButton from "../components/ExtendedButton";
import LoadingComponent from "../components/LoadingComponent";
import NotFoundComponent from "../components/NotFoundComponent";
import { LAYOUT_PADDING } from "../constants/styles";
import { JobWithCompanyQuery } from "../generated/graphqlTypes";
import withAuthentication, { AuthInjectedProps } from "../hocs/withAuthentication";
import PrivateLayout from "../layout/PrivateLayout";

type JobPostProps = RouteComponentProps<{
  jobId: string;
}> &
  AuthInjectedProps;

const Job: React.FC<JobPostProps> = ({ jobId, user }) => {
  const { data, loading, error } = useQuery<JobWithCompanyQuery>(JOB_WITH_COMPANY, {
    variables: { id: jobId }
  });
  const classes = useStyles();

  if (loading) return <LoadingComponent />;
  if (error) return <h1>Oops, something went wrong</h1>;

  const isCurrentUser = user.uid == data.job.recruiterId;

  if (!data || !data.job) return <NotFoundComponent />;
  const {
    position,
    description,
    location,
    qualifications,
    company,
    duration,
    yearsOfExperience
  } = data.job;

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

      <BoxLayout className={classes.main}>
        <div className={classes.container}>
          <div className={classes.avatarContainer}>
            <Avatar src={company.avatarURL} className={classes.avatar}>
              {company.name[0]}
            </Avatar>
            <div>
              <Typography gutterBottom>
                <strong>{position}</strong>
              </Typography>
              <Typography className={classes.details} variant="body2">
                <LocationOn color="primary" className={classes.icon} fontSize="small" /> {location}
              </Typography>
            </div>
          </div>
          <div>
            <Typography gutterBottom>
              <strong>Position Type:</strong> {position}
            </Typography>
            <Typography gutterBottom>
              <strong>Job Location:</strong> {location}
            </Typography>
            <Typography gutterBottom>
              <strong>Company:</strong> {company.name}
            </Typography>
          </div>
          <div>
            <Typography gutterBottom>
              <strong>Years of Experience:</strong> {yearsOfExperience}
            </Typography>
            <Typography gutterBottom>
              C<strong>Duration:</strong> {duration}
            </Typography>
          </div>
          <div>
            {isCurrentUser && (
              <ExtendedButton loading={false} variant="contained" color="primary">
                Action <ExpandMore />
              </ExtendedButton>
            )}
          </div>
        </div>
        <div className={classes.content}>
          <Typography variant="subtitle1" gutterBottom>
            <strong>Description</strong>
          </Typography>
          <Typography variant="body1">{description}</Typography>
          <Typography variant="subtitle1" className={classes.subtitle} gutterBottom>
            <strong>Requirements</strong>
          </Typography>
          <ul className={classes.qualificationsList}>
            {qualifications.map((qualification, index) => (
              <li key={index}>
                <Typography variant="body1"> {qualification}</Typography>
              </li>
            ))}
          </ul>
          {yearsOfExperience && (
            <div>
              <Typography variant="subtitle1" className={classes.subtitle} gutterBottom>
                <strong>Experience Type</strong>
              </Typography>
              <Typography variant="body1">{yearsOfExperience}</Typography>
            </div>
          )}
          {isCurrentUser && (
            <div>
              <Typography variant="subtitle1" className={classes.subtitle}>
                <strong>Applications</strong>
              </Typography>
              <JobApplications jobId={jobId} />
            </div>
          )}
        </div>
      </BoxLayout>
    </PrivateLayout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  main: {
    marginTop: theme.spacing(2)
  },
  title: {
    padding: theme.spacing(0, 3, 2),
    borderBottom: "1px solid #a6a6a6",
    textAlign: "center"
  },
  content: {
    padding: theme.spacing(3, 3)
  },
  subtitle: {
    marginTop: theme.spacing(2)
  },
  qualificationsList: {
    margin: 0
  },
  container: {
    display: "flex",
    justifyContent: "space-between",
    padding: theme.spacing(LAYOUT_PADDING)
  },
  avatarContainer: {
    display: "flex",
    flexDirection: "row"
  },
  avatar: {
    width: theme.spacing(8),
    height: theme.spacing(8),
    marginRight: theme.spacing(1)
  },
  details: {
    display: "flex",
    alignItems: "center"
  },
  icon: {
    marginLeft: theme.spacing(-0.5)
  }
}));

export default withAuthentication(Job);
