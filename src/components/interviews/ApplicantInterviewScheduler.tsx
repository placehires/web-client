import React, { useState, useEffect } from "react";
import { Grid, Typography, Button } from "@material-ui/core";
import BoxLayout from "../BoxLayout";
import { makeStyles, Theme } from "@material-ui/core/styles";
import DateFnsUtils from '@date-io/date-fns';
import {
  MuiPickersUtilsProvider,
  DatePicker,
} from '@material-ui/pickers';
import moment from "moment-timezone";

import {
  useSelectInterviewMutation,
  useJobWithInterviewQuery,
  useInterviewsQuery
} from "../../generated/graphqlHooks";
import { bold } from "chalk";

type Interview = {
  __typename?: string,
  _id: string,
  applicantId?: string,
  start?: string | Date,
  end?: string | Date,
  jobId: string,
}

const convertDateTimeToCurrentLocale = (interviews: Interview[]): Interview[] => {
  for (let i = 0; i < interviews.length; i++) {
    interviews[i].start = new Date(moment(interviews[i].start).tz("GMT").format())
    interviews[i].end = new Date(moment(interviews[i].end).tz("GMT").format())
  }
  return interviews;
}

const ApplicantInterviewScheduler = () => {
  const classes = useStyles();

  // TODO: get jobId from previous job page or wherever this page is supposed to be called from
  const jobId = "6136c69dd10ea03ed88d1acb"
  const applicantId = "DzW5124Q8YQeaxW83HajkfCuqWw2"

  // Queries
  const { data: jobData } = useJobWithInterviewQuery({variables:{id: jobId}});
  const { data: interviewsData } = useInterviewsQuery();

  // Mutation
  const [selectInterviewSlot] = useSelectInterviewMutation();

  const [interviews, setInterviews] = useState<Interview[]>([])

  // Interview Details Fields
  const [minimumNotice, setMinimumNotice] = useState(1);
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");

  const [selectedTimeId, setSelectedTimeId] = useState("");
  const interviewer = "David Nicolson"
  const restaurant = "Bar Burrito"

  useEffect(() => {
    if(jobData) {
      setMinimumNotice(jobData.job.interviewDetails.minimumNotice);
      setDescription(jobData.job.interviewDetails.description);
      setLocation(jobData.job.interviewDetails.location);
    }
    if(interviewsData) {
      let relevantInterviews: Interview[] = interviewsData.interviews.filter(interview => interview.jobId==jobId);
      relevantInterviews = convertDateTimeToCurrentLocale(relevantInterviews.map(interview => ({...interview})));
      setInterviews(relevantInterviews)
    }
  }, [jobData, interviewsData])


  const [startDate, setStartDate] = useState(new Date());


  // TODO: display some kind of success feedback to user.
  // Problem: user can book multiple interviews of same job
  // Problem: user can book interview already booked by another user
  const handleConfirm = () => {
    console.log(selectedTimeId);
    selectInterviewSlot({variables: {id: selectedTimeId, applicantId: applicantId}})
  }

  const displayTimeSlotsOfSelectedDate = () => {
    return (<>{interviews.map((interview) => {
      if (moment(startDate).format("MMMM Do YYYY") == moment(interview.start).format("MMMM Do YYYY"))
        return (
          <div className={classes.slot}>
            <div className={classes.time} onClick={() => setSelectedTimeId(interview._id)}>
              {moment(interview.start).format("HH:mm").toString()}
              {" "}-{" "}
              {moment(interview.end).format("HH:mm").toString()}
            </div>
            <Button
              className={(interview._id == selectedTimeId) ? classes.saveButton : classes.hiddenButton}
              variant="contained" color="primary" size="small"
              onClick={handleConfirm}
            >
              Confirm
            </Button>
          </div>
        );
    })}</>)
    
  }

  return (
    <div>
      <div className={classes.topCardFlexBox}>
        <div>
          <Typography variant="h4" color="inherit">
            Book My Interview
          </Typography>
          <Typography variant="body1">
            Select your best time slot.
          </Typography>
        </div>

    </div>
        <BoxLayout>
          <Grid container spacing={2} justify="flex-end">

            <Grid item xs={4}>
              <Typography variant="h6">
                Interview with {interviewer}
              </Typography>
              <Typography variant="subtitle1">
                From {restaurant}
              </Typography>
              <br/>
              <Typography variant="body1">
                <b>Location:</b> {location}
              </Typography>
              <Typography variant="body1">
                <b>Minimum notice:</b> {minimumNotice} day(s)
              </Typography>
              <Typography variant="body1">
                <b>Description:</b> {description}
              </Typography>
            </Grid>

            <Grid item xs={8} className={classes.hasLeftBorder}>
              <Typography variant="h6">
                Select a Date & Time
              </Typography>
              <Typography variant="subtitle1">
                Pick an available time slot
              </Typography>
              <br/>
              <div className={classes.dateTimeSelectArea}>
                <MuiPickersUtilsProvider utils={DateFnsUtils}>
                    <DatePicker
                      disableToolbar
                      disablePast
                      variant="static"
                      format="MM/dd/yyyy"
                      margin="normal"
                      id="date-picker-inline"
                      label="Date picker inline"
                      value={moment(startDate).format()}
                      onChange={(date: Date) => setStartDate(date)}
                    />
                </MuiPickersUtilsProvider>
                <div>
                  <Typography variant="h6">
                    {moment(startDate).format("dddd, MMMM Do YYYY")}
                  </Typography>
                  {displayTimeSlotsOfSelectedDate()}
                </div>
              </div>
            </Grid>
          </Grid>
        </BoxLayout>
    </div>
  )
}


const useStyles = makeStyles((theme: Theme) => ({
  hasLeftBorder: {
    borderLeft: "1px solid #33333333",
  },
  dateTimeSelectArea: {
    display: "flex",
    flexDirection: "row",
  },
  timeSelectArea: {
    display: "flex",
    flexDirection: "column",
  },
  slot: {
    display: "flex",
    flexDirection: "row",
    marginTop: 10,
  },
  time: {
    flex: "1",
    border: "2px solid rgba(50,50,255,0.5)",
    padding: 5,
    borderRadius: 10,
    marginRight: 5,
    backgroundColor: "rgba(50,50,255,0.2)",
    color: "rgba(0,0,255,0.9)",
    textAlign: "center"
  },
  saveButton: {
    borderRadius: 10,
  },
  hiddenButton: {
    display: "none",
  },
  topCardFlexBox: {
    margin: "auto auto",
    maxWidth: theme.breakpoints.values.md,
    minHeight: 70,
  },

}));

export default ApplicantInterviewScheduler;
