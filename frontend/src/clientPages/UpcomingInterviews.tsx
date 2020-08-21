import React, { useState, useEffect } from "react";
import { useQuery } from "@apollo/react-hooks";
import { APPLICANT_APPLICATIONS } from "../apollo/operations/applicationOperations";
import LoadingComponent from "../components/LoadingComponent";
import { ApplicantApplicationsQuery, Application } from "../generated/graphqlTypes";
import { RouteComponentProps } from "@reach/router";
import { Typography, Card, Avatar, IconButton, Hidden } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import {
  DateRange,
  Schedule,
  LocationOn,
  CheckBox,
  EventAvailable,
  NotInterested,
  Mood,
  AssignmentTurnedInOutlined
} from "@material-ui/icons";
import { LAYOUT_PADDING } from "../styles/variables";
import { APPLICATION_STATUS_VALUES } from "../utils/constants";

type UpcomingInterviewsProps = RouteComponentProps;

type InterviewCardProps = {
  application: Application
};

const UpcomingInterviews: React.FC<UpcomingInterviewsProps> = () => {
  const classes = useStyles();
  const { data, loading, error } = useQuery<ApplicantApplicationsQuery>(APPLICANT_APPLICATIONS);
  let [atLeastOne, setAtLeastOne] = useState(false);

  const InterviewCard: React.FC<InterviewCardProps> = ({
   application: {
     status,
     job: { id: jobId, position, location, company }
   }
    }) => {
    useEffect(() => {
      setAtLeastOne(true);
    });

    return (
      <Card className={classes.card}>
        <Typography variant="h6" gutterBottom>
          {position}
        </Typography>
        <div className={classes.flexContainer}>
          <div className={classes.flexInterviewer}>
            <Avatar src={company.avatarURL} />
            <Typography>INTERVIEWER_NAME</Typography>
            <Typography variant="caption">{company.name}</Typography>
          </div>
          <div className={classes.flexDetails}>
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
          <div className={classes.flexOptions}>
            {(status === APPLICATION_STATUS_VALUES.SELECTED_FOR_INTERVIEW) ? (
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
            ) }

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

  if (loading) return <LoadingComponent />;
  if (error) return <h1>{error.message}</h1>;

  return (
    <div className={classes.main}>
      <Typography variant="h4" gutterBottom>
        Upcoming Interviews
      </Typography>
      <Typography variant="caption">View your scheduled interviews' time and location.</Typography>

      {data.applicantApplications.map((application) =>
          (application.status === APPLICATION_STATUS_VALUES.SELECTED_FOR_INTERVIEW || application.status === APPLICATION_STATUS_VALUES.INTERVIEWED) && (
            < InterviewCard
            key = {application.id}
            application={application}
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
  card: {
    padding: theme.spacing(LAYOUT_PADDING),
    marginTop: theme.spacing(LAYOUT_PADDING),
    maxWidth: theme.breakpoints.values.md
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
  },
  flexContainer: {
    display: "flex",
    justifyContent: "space-between"
  },
  flexInterviewer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    margin: LAYOUT_PADDING
  },
  flexDetails: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    margin: LAYOUT_PADDING
  },
  flexOptions: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-end"
  }
}));

export default UpcomingInterviews;
