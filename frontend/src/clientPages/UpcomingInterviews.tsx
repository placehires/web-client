import React from "react";
import { useQuery } from "@apollo/react-hooks";
import { APPLICANT_APPLICATIONS } from "../apollo/operations/applicationOperations";
import LoadingComponent from "../components/LoadingComponent";
import { ApplicantApplicationsQuery } from "../generated/graphqlTypes";
import { RouteComponentProps } from "@reach/router";
import { Typography, Card, Avatar } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { DateRange, Schedule, LocationOn, CheckBox, EventAvailable } from "@material-ui/icons";
import { LAYOUT_PADDING } from "../styles/variables";
import withAuthentication, { AuthInjectedProps } from "../hocs/withAuthentication";

interface UpcomingInterviewsProps extends RouteComponentProps, AuthInjectedProps {}

type InterviewCardProps = {
  Interviewer: string;
  Company: string;
  Date: string;
  Time: string;
  Address: string;
};

const INTERVIEW_DETAILS = [
  {
    Interviewer: "Max Jobs",
    Company: "Compnay Name",
    Date: "Thursday, 19 May",
    Time: "10am - 12pm",
    Address: "68 Corporate Drive, Scarborough"
  },
  {
    Interviewer: "Max Jobs",
    Company: "Compnay Name",
    Date: "Thursday, 19 May",
    Time: "10am - 12pm",
    Address: "68 Corporate Drive, Scarborough"
  }
];

const InterviewCard = (props: InterviewCardProps) => {
  const classes = useStyles();

  return (
    <Card className={classes.card}>
      <div className={classes.flexContainer}>
        <div className={classes.flexInterviewer}>
          <Avatar />
          <Typography>{props.Interviewer}</Typography>
          <Typography variant="caption">{props.Company}</Typography>
        </div>
        <div className={classes.flexDetails}>
          <div className={classes.details}>
            <DateRange color="primary" fontSize="small" className={classes.smallIcon} />
            <Typography color="textSecondary">{props.Date}</Typography>
          </div>
          <div className={classes.details}>
            <Schedule color="primary" fontSize="small" className={classes.smallIcon} />
            <Typography color="textSecondary">{props.Time}</Typography>
          </div>
          <div className={classes.details}>
            <LocationOn color="primary" fontSize="small" className={classes.smallIcon} />
            <Typography noWrap color="textSecondary">
              {props.Address}
            </Typography>
          </div>
        </div>
        <div className={classes.flexOptions}>
          <div className={classes.details}>
            <Typography color="textSecondary" className={classes.hiddenMdDown}>
              Mark as completed
            </Typography>
            <CheckBox className={`${classes.green} ${classes.smallIcon}`} />
          </div>
          <div className={classes.details}>
            <Typography color="textSecondary" className={classes.hiddenMdDown}>
              Add to my calendar
            </Typography>
            <EventAvailable color="primary" className={classes.smallIcon} />
          </div>
        </div>
      </div>
    </Card>
  );
};

const UpcomingInterviews: React.FC<UpcomingInterviewsProps> = () => {
  const classes = useStyles();
  const interviews = INTERVIEW_DETAILS;
  const { data, loading, error } = useQuery<ApplicantApplicationsQuery>(APPLICANT_APPLICATIONS);

  if (loading) return <LoadingComponent />;
  if (error) return <h1>{error.message}</h1>;
  console.log(data);

  return (
    <div className={classes.main}>
      <Typography variant="h4" gutterBottom>
        Upcoming Interviews
      </Typography>
      <Typography variant="caption">View your scheduled interviews' time and location.</Typography>

      {/* {
        data.applicantApplications.map((application) => (
          <InterviewCard 
            key={application.id}
            Interviewer="noName"  
            Company={application.job.company}
            Date={}
            Time={}
            Address={application.job.location}
             />
        )) 
      } */}

      {interviews.map((interview, index) => (
        <InterviewCard
          key={index}
          Interviewer={interview.Interviewer}
          Company={interview.Company}
          Date={interview.Date}
          Time={interview.Time}
          Address={interview.Address}
        />
      ))}
    </div>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  main: {
    padding: theme.spacing(LAYOUT_PADDING)
  },
  hiddenMdDown: {
    [theme.breakpoints.down("md")]: {
      display: "none"
    }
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
    display: "flex"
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

export default withAuthentication(UpcomingInterviews);
