import React, { useState, useEffect } from "react";
import { useQuery, useMutation } from "@apollo/react-hooks";
import { APPLICANT_APPLICATIONS, UPDATE_APPLICATION_STATUS } from "../apollo/operations/applicationOperations";
import LoadingComponent from "../components/LoadingComponent";
import { ApplicantApplicationsQuery, UpdateApplicationStatusMutation } from "../generated/graphqlTypes";
import { RouteComponentProps } from "@reach/router";
import { Typography, Card, Avatar, IconButton } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { DateRange, Schedule, LocationOn, CheckBox, EventAvailable } from "@material-ui/icons";
import { LAYOUT_PADDING } from "../styles/variables";
import { APPLICATION_STATUS_VALUES } from "../utils/constants";

interface UpcomingInterviewsProps extends RouteComponentProps {}

type InterviewCardProps = {
  interviewer: string;
  company: string;
  date: string;
  time: string;
  address: string;
  position: string;
  avatarURL: string;
  id: string;
};


const UpcomingInterviews: React.FC<UpcomingInterviewsProps> = () => {
  const classes = useStyles();
  const { data, loading, error } = useQuery<ApplicantApplicationsQuery>(APPLICANT_APPLICATIONS);
  const [ updateApplicationStatus ] = useMutation<UpdateApplicationStatusMutation>(UPDATE_APPLICATION_STATUS);
  const [atLeastOne, setAtLeastOne] = useState(false);


  const InterviewCard = (props: InterviewCardProps) => {
    const classes = useStyles();
  
    useEffect(() => {
      setAtLeastOne(true)
      
    }, [])

    const handleClick = () => {
      updateApplicationStatus({variables: {id: props.id, status: APPLICATION_STATUS_VALUES.INTERVIEWED}})
    }

    return (
      <Card className={classes.card}>
        <Typography variant='h6' gutterBottom>{props.position}</Typography>
        <div className={classes.flexContainer}>
          <div className={classes.flexInterviewer}>
            <Avatar src={props.avatarURL}/>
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
            <div className={classes.details}>
              <Typography color="textSecondary" className={classes.hiddenMdDown}>
                Mark as completed
              </Typography>
              <IconButton size='small' onClick={handleClick}>
                <CheckBox className={`${classes.green} ${classes.smallIcon}`} />
              </IconButton>
            </div>
            <div className={classes.details}>
              <Typography color="textSecondary" className={classes.hiddenMdDown}>
                Add to my calendar
              </Typography>
              <IconButton size='small'>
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

      {
        data.applicantApplications.map((application) => (
          application.status == APPLICATION_STATUS_VALUES.SELECTED_FOR_INTERVIEW ? 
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
            />
          :
            ''
        )) 
      }

      {
        !atLeastOne ? 
          <h2>You have no interviews</h2>
        : ''
      }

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
