import React, { useState, useEffect } from "react";
import { useQuery } from "@apollo/react-hooks";
import { APPLICANT_APPLICATIONS } from "../apollo/operations/applicationOperations";
import LoadingComponent from "../components/LoadingComponent";
import { ApplicantApplicationsQuery } from "../generated/graphqlTypes";
import { RouteComponentProps } from "@reach/router";
import { Typography, Card, Avatar, IconButton } from "@material-ui/core";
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
  interviewer: string;
  company: string;
  date: string;
  time: string;
  address: string;
  position: string;
  avatarURL: string;
  status: string;
  id: string;
};

const UpcomingInterviews: React.FC<UpcomingInterviewsProps> = () => {
  const classes = useStyles();
  const { data, loading, error } = useQuery<ApplicantApplicationsQuery>(APPLICANT_APPLICATIONS);
  const [atLeastOne, setAtLeastOne] = useState(false);

  const InterviewCard = (props: InterviewCardProps) => {
    useEffect(() => {
      setAtLeastOne(true);
    }, []);

    return (
      <Card className={classes.card}>
        <Typography variant="h6" gutterBottom>
          {props.position}
        </Typography>
        <div className={classes.flexContainer}>
          <div className={classes.flexInterviewer}>
            <Avatar src={props.avatarURL} />
            <Typography>{props.interviewer}</Typography>
            <Typography variant="caption">{props.company}</Typography>
          </div>
          <div className={classes.flexDetails}>
            <div className={classes.details}>
              <DateRange color="primary" fontSize="small" className={classes.smallIcon} />
              <Typography color="textSecondary">{props.date}</Typography>
            </div>
            <div className={classes.details}>
              <Schedule color="primary" fontSize="small" className={classes.smallIcon} />
              <Typography color="textSecondary">{props.time}</Typography>
            </div>
            <div className={classes.details}>
              <LocationOn color="primary" fontSize="small" className={classes.smallIcon} />
              <Typography noWrap color="textSecondary">
                {props.address}
              </Typography>
            </div>
          </div>
          <div className={classes.flexOptions}>
            {props.status == APPLICATION_STATUS_VALUES.HIRED ? (
              <div className={classes.details}>
                <Typography color="textSecondary">Hired</Typography>
                <CheckBox className={`${classes.green} ${classes.smallIcon}`} />
              </div>
            ) : props.status == APPLICATION_STATUS_VALUES.SELECTED_FOR_INTERVIEW ? (
              <div className={classes.details}>
                <Typography color="textSecondary">Selected for Interview</Typography>
                <Mood color="primary" className={`${classes.smallIcon}`} />
              </div>
            ) : props.status == APPLICATION_STATUS_VALUES.INTERVIEWED ? (
              <div className={classes.details}>
                <Typography color="textSecondary">Interviewed</Typography>
                <Mood className={`${classes.green} ${classes.smallIcon}`} />
              </div>
            ) : props.status == APPLICATION_STATUS_VALUES.NO_LONGER_CONSIDERED ? (
              <div className={classes.details}>
                <Typography color="textSecondary">No Longer Considered</Typography>
                <NotInterested color="error" className={`${classes.smallIcon}`} />
              </div>
            ) : props.status == APPLICATION_STATUS_VALUES.UNDER_REVIEW ? (
              <div className={classes.details}>
                <Typography color="textSecondary">Under Review</Typography>
                <CheckBox className={`${classes.green} ${classes.smallIcon}`} />
              </div>
            ) : (
              <div className={classes.details}>
                <Typography color="textSecondary">Applied</Typography>
                <AssignmentTurnedInOutlined className={`${classes.green} ${classes.smallIcon}`} />
              </div>
            )}

            <div className={classes.details}>
              <Typography color="textSecondary">Add to my calendar</Typography>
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

      {data.applicantApplications.map((application) => (
        <InterviewCard
          key={application.id}
          id={application.id}
          interviewer="Interviewer Name"
          avatarURL={application.job.company.avatarURL}
          company={application.job.company.name}
          position={application.job.position}
          date="DATE_HERE"
          time="INTERVIEW_TIME_HERE"
          address={application.job.location}
          status={application.status}
        />
      ))}

      {!atLeastOne ? <h2>You have no interviews. Apply to jobs now!</h2> : ""}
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
  grey: {
    color: theme.palette.grey.A700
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
