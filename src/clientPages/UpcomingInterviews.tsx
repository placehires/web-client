import { useQuery } from "@apollo/react-hooks";
import { Avatar, Card, Hidden, IconButton, Typography } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import {
  AssignmentTurnedInOutlined,
  DateRange,
  EventAvailable,
  LocationOn,
  Mood,
  Schedule
} from "@material-ui/icons";
import { RouteComponentProps } from "@reach/router";
import React, { useEffect, useState } from "react";

import {
  APPLICANT_APPLICATIONS,
  RECRUITER_APPLICATIONS_BY_STATUS
} from "../apollo/operations/applicationOperations";
import LoadingComponent from "../components/LoadingComponent";
import {
  ApplicantApplicationsQuery,
  Application,
  RecruiterApplicationsByStatusQuery
} from "../generated/graphqlTypes";
import withAuthentication, { AuthInjectedProps } from "../hocs/withAuthentication";
import { LAYOUT_PADDING } from "../styles/variables";
import { APPLICANT_ROLE, APPLICATION_STATUS_VALUES, RECRUITER_ROLE } from "../utils/constants";

type UpcomingInterviewsProps = RouteComponentProps & AuthInjectedProps;

type InterviewCardProps = {
  application: Application;
  setAtLeastOne: Function;
  userRole: string;
};

const InterviewCard: React.FC<InterviewCardProps> = ({
  application: {
    status,
    job: { position, location, company },
    applicant
  },
  setAtLeastOne,
  userRole
}) => {
  useEffect(() => {
    setAtLeastOne(true);
  });
  const classes = useStyles();
  const avatarURL = userRole == APPLICANT_ROLE ? company.avatarURL : applicant.avatarURL;
  const name =
    userRole == APPLICANT_ROLE ? company.name : `${applicant.firstName} ${applicant.lastName}`;

  return (
    <Card className={classes.cardMain}>
      <Typography variant="h6" gutterBottom>
        {position}
      </Typography>
      <div className={classes.mainContainer}>
        <div className={classes.interviewerContainer}>
          <Avatar src={avatarURL} />
          <Typography>{name}</Typography>
          {userRole == APPLICANT_ROLE && (
            <Typography variant="caption">INTERVIEWER_NAME</Typography>
          )}
        </div>
        <div className={classes.detailsContainer}>
          <div className={classes.details}>
            <DateRange color="primary" fontSize="small" className={classes.smallIcon} />
            <Typography color="textSecondary">ENTER_DATE_HERE</Typography>
          </div>
          <div className={classes.details}>
            <Schedule color="primary" fontSize="small" className={classes.smallIcon} />
            <Typography color="textSecondary">ENTER_TIME_HERE</Typography>
          </div>
          <div className={classes.details}>
            <LocationOn color="primary" fontSize="small" className={classes.smallIcon} />
            <Typography noWrap color="textSecondary">
              {location}
            </Typography>
          </div>
        </div>
        <div className={classes.optionsContainer}>
          {status === APPLICATION_STATUS_VALUES.SELECTED_FOR_INTERVIEW ? (
            <div className={classes.details}>
              <Hidden mdDown>
                <Typography color="textSecondary">Selected for Interview</Typography>
              </Hidden>
              <Mood className={`${classes.smallIcon} ${classes.green}`} />
            </div>
          ) : (
            <div className={classes.details}>
              <Hidden mdDown>
                <Typography color="textSecondary">Interviewed</Typography>
              </Hidden>
              <AssignmentTurnedInOutlined className={`${classes.green} ${classes.smallIcon}`} />
            </div>
          )}

          <div className={classes.details}>
            <Hidden mdDown>
              <Typography color="textSecondary">Add to my calendar</Typography>
            </Hidden>
            <IconButton size="small">
              <EventAvailable color="primary" className={classes.smallIcon} />
            </IconButton>
          </div>
        </div>
      </div>
    </Card>
  );
};

const UpcomingInterviews: React.FC<UpcomingInterviewsProps> = ({ user }) => {
  const classes = useStyles();
  const { data: applicantData, loading: applicantLoading, error: applicantError } = useQuery<
    ApplicantApplicationsQuery
  >(APPLICANT_APPLICATIONS, { skip: user.role == RECRUITER_ROLE });
  const { data: selectedData, loading: selectedLoading, error: selectedError } = useQuery<
    RecruiterApplicationsByStatusQuery
  >(RECRUITER_APPLICATIONS_BY_STATUS, {
    variables: { status: APPLICATION_STATUS_VALUES.SELECTED_FOR_INTERVIEW },
    skip: user.role == APPLICANT_ROLE
  });
  const { data: interviewedData, loading: interviewedLoading, error: interviewedError } = useQuery<
    RecruiterApplicationsByStatusQuery
  >(RECRUITER_APPLICATIONS_BY_STATUS, {
    variables: { status: APPLICATION_STATUS_VALUES.INTERVIEWED },
    skip: user.role == APPLICANT_ROLE
  });
  const recruiterData =
    selectedData &&
    interviewedData &&
    selectedData.recruiterApplicationsByStatus.concat(
      interviewedData.recruiterApplicationsByStatus
    );

  const [atLeastOne, setAtLeastOne] = useState(false);

  const loading = applicantLoading || selectedLoading || interviewedLoading;
  const error = applicantError || selectedError || interviewedError;

  if (loading) return <LoadingComponent />;
  if (error) return <h1>{error.message}</h1>;

  return (
    <div className={classes.main}>
      <Typography variant="h4" gutterBottom>
        Upcoming Interviews
      </Typography>
      <Typography variant="caption">View your scheduled interviews' time and location.</Typography>

      {user.role == APPLICANT_ROLE
        ? applicantData &&
          applicantData.applicantApplications.map(
            (application) =>
              (application.status === APPLICATION_STATUS_VALUES.SELECTED_FOR_INTERVIEW ||
                application.status === APPLICATION_STATUS_VALUES.INTERVIEWED) && (
                <InterviewCard
                  key={application.id}
                  application={application}
                  setAtLeastOne={() => setAtLeastOne(true)}
                  userRole={user.role}
                />
              )
          )
        : recruiterData &&
          recruiterData.map(
            (application) =>
              (application.status === APPLICATION_STATUS_VALUES.SELECTED_FOR_INTERVIEW ||
                application.status === APPLICATION_STATUS_VALUES.INTERVIEWED) && (
                <InterviewCard
                  key={application.id}
                  application={application}
                  setAtLeastOne={() => setAtLeastOne(true)}
                  userRole={user.role}
                />
              )
          )}

      {!atLeastOne && <h2>You have no interviews. Apply to jobs now!</h2>}
    </div>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  main: {
    padding: theme.spacing(LAYOUT_PADDING)
  },
  cardMain: {
    padding: theme.spacing(LAYOUT_PADDING),
    marginTop: theme.spacing(LAYOUT_PADDING),
    maxWidth: theme.breakpoints.values.md
  },
  mainContainer: {
    display: "flex",
    justifyContent: "space-between"
  },
  interviewerContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    margin: LAYOUT_PADDING
  },
  detailsContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    margin: LAYOUT_PADDING
  },
  optionsContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-end"
  },
  smallIcon: {
    margin: LAYOUT_PADDING
  },
  green: {
    color: theme.palette.success.main
  },
  details: {
    display: "flex",
    alignItems: "center"
  }
}));

export default withAuthentication(UpcomingInterviews);
