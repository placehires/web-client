import React, { useState, useEffect } from "react";
import {
  Button, 
  Typography, 
  Grid, 
  Select, 
  FormControl, 
  InputLabel, 
  MenuItem, 
  TextField
} from "@material-ui/core";
import BoxLayout from "../BoxLayout";
import { makeStyles, Theme } from "@material-ui/core/styles";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { momentLocalizer } from "react-big-calendar";
import moment from "moment";
import Scheduler, { Event } from "./Scheduler";
import TimeRangePicker from "./TimeRangePicker";
import {
  useUpdateInterviewDetailsMutation,
  useCreateInterviewMutation,
  useJobWithInterviewQuery,
  useInterviewsQuery
} from "../../generated/graphqlHooks";

// Note: Currently, only interview details can be editted front to back when the "Save" button is clicked
//       New interview slots are created everytime we "Save"
//       Need to add locale
//       When available time is selected on the calendar, the "events" are not merged,
//        which results in error in the timeslot generator (ask Trung for more details)
const localizer = momentLocalizer(moment);

const RecruiterInterviewScheduler = () => {
  const classes = useStyles();

  // TODO: get jobId from previous job page or wherever this page is supposed to be called from
  const jobId = "6136c69dd10ea03ed88d1acb"

  // Queries
  const { data: jobData } = useJobWithInterviewQuery({variables:{id: jobId}});
  const { data: interviewsData } = useInterviewsQuery();

  // Mutations
  const [updateInterviewDetails] = useUpdateInterviewDetailsMutation();
  const [createInterviewSlot] = useCreateInterviewMutation();

  const [events, setEvents] = useState<Event[]>([
    {
      start: new Date('Wed Sep 06 2021 10:30:00'),
      end: new Date('Wed Sep 06 2021 10:40:00')
    },
  ])

  // Fields to help with interview slots creation
  const [workHours, setWorkHours] = useState<[string, string]>(["09:00", "17:00"])
  const [interviewDuration, setInterviewDuration] = useState(10);
  const [bufferTime, setBufferTime] = useState(0);

  // Interview Details Fields
  const [minimumNotice, setMinimumNotice] = useState(1);
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");

  // Localization
  const [timeLocation, setTimeLocation] = useState(0);

  useEffect(() => {
    if(jobData) {
      setMinimumNotice(jobData.job.interviewDetails.minimumNotice);
      setDescription(jobData.job.interviewDetails.description);
      setLocation(jobData.job.interviewDetails.location);
    }
    if(interviewsData) {
      console.log(interviewsData.interviews) // this data is grabbed to be used for editing later on
    }
  }, [jobData])
  
  const handleSave = () => {
    console.log("%c" + "Save Clicked", "color:red; font-weight:bold;")
    console.log("%c" + "Location: " + location, "color:blue; font-weight:bold;")
    console.log("%c" + "Min Notice: " + minimumNotice, "color:blue; font-weight:bold;")
    console.log("%c" + "Description: " + description, "color:blue; font-weight:bold;")

    const newEvents: Event[] = [];
    events.forEach((event) => {
      const start = moment(event.start);
      const end = moment(event.end);
      const tempTime = moment(start);

      while (tempTime.add(interviewDuration, "minutes") <= end) {
        newEvents.push({
          start: tempTime.subtract(interviewDuration, "minutes").format(),
          end: tempTime.add(interviewDuration, "minutes").format()
        })
        tempTime.add(bufferTime, "minutes")
      }
    })

    console.log(newEvents);
    // Create new interview slot in the db
    newEvents.forEach(interview => createInterviewSlot({variables: {jobId: jobId, interviewFields: {start: new Date(interview.start), end: new Date(interview.end)}}}))

    // Update interview detail for job
    updateInterviewDetails({
      variables: {
        id: jobId,
        interviewDetailsFields: {
          location: location,
          minimumNotice: minimumNotice,
          description: description
        }
      }
    });

    return newEvents;
  }

  return (
    <div>
      <div className={classes.topCardFlexBox}>
        <div>
          <Typography variant="h4" color="inherit">
            Schedule My Interview
          </Typography>
          <Typography variant="body1">
            Select your best time slots.
          </Typography>
        </div>
      </div>

      <BoxLayout>
        <div className={classes.cueText}>
          <Typography variant="h5" color="inherit">
            What is your availability?
          </Typography>
          <Typography variant="body1">
            Please click and drag your available time slots in the calendar.
          </Typography>
        </div>
        <Scheduler 
          events={events}
          setEvents={setEvents}
          localizer={localizer}
          startHour={workHours[0]}
          endHour={workHours[1]}
        />

        <Grid container spacing={3} className={classes.grid} justify="flex-end">
          <Grid item xs={4}>
            <Typography variant="h5">
              Work Hours
            </Typography>
            <TimeRangePicker selectedTimes={workHours} setSelectedTimes={setWorkHours} />
          </Grid>

          <Grid item xs={4}>
            <Typography variant="h5">
              Interview Duration
            </Typography>
            <FormControl variant="outlined" className={classes.formControl}>
              <Select
                variant="outlined"
                value={interviewDuration}
                onChange={(event: any) => {setInterviewDuration(event.target.value);}}
              >
                <MenuItem value={10}>10 minutes</MenuItem>
                <MenuItem value={15}>15 minutes</MenuItem>
                <MenuItem value={20}>20 minutes</MenuItem>
                <MenuItem value={30}>30 minutes</MenuItem>
                <MenuItem value={45}>45 minutes</MenuItem>
                <MenuItem value={60}>1 hour</MenuItem>
                <MenuItem value={120}>2 hours</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={4}>
            <Typography variant="h5">
              Buffer Time
            </Typography>
            <FormControl variant="outlined" className={classes.formControl}>
              <Select
                variant="outlined"
                value={bufferTime}
                onChange={(event: any) => {setBufferTime(event.target.value);}}
              >
                <MenuItem value={0}>none</MenuItem>
                <MenuItem value={5}>5 minutes</MenuItem>
                <MenuItem value={10}>10 minutes</MenuItem>
                <MenuItem value={15}>15 minutes</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>

        <Grid container spacing={3} className={classes.grid} justify="flex-end">
          
          <Grid item xs={4}>
            <Typography variant="h5">
              Description
            </Typography>
            <TextField
              id="description"
              type="text"
              placeholder="Description"
              variant="outlined"
              className={classes.textField}
              value={description}
              onChange={(event)=>setDescription(event.target.value)}
            />
          </Grid>

          <Grid item xs={4}>
            <Typography variant="h5">
              Location
            </Typography>
            <TextField
              id="location"
              type="text"
              placeholder="Location"
              variant="outlined"
              className={classes.textField}
              value={location}
              onChange={(event)=>{setLocation(event.target.value)}}
            />
          </Grid>

          <Grid item xs={4}>
            <Typography variant="h5">
              Minimum notice
            </Typography>
            <FormControl variant="outlined" className={classes.formControl}>
              <Select
                variant="outlined"
                value={minimumNotice}
                onChange={(event: any) => {setMinimumNotice(event.target.value);}}
              >
                <MenuItem value={1}>1 Day</MenuItem>
                <MenuItem value={2}>2 Days</MenuItem>
                <MenuItem value={3}>3 Days</MenuItem>
                <MenuItem value={7}>1 Week</MenuItem>
                <MenuItem value={14}>2 Weeks</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>

        <hr/>

        <div className={classes.schedulerFooter}>
          <div className={classes.schedulerFooterInnerBox}>
            <Typography variant="h6" color="inherit">
                All meeting times will be booked in: 
            </Typography>
            {/* <FormControl variant="outlined" className={classes.formControl}>
              <InputLabel>Localization</InputLabel>
              <Select
                variant="outlined"
                value={timeLocation}
                onChange={(event: any) => {setTimeLocation(event.target.value);}}
                label="Localization"
              >
                <MenuItem value={0}>Eastern Time - US & CANADA</MenuItem>
                <MenuItem value={1}>Whatever Time</MenuItem>
                <MenuItem value={2}>Other Time</MenuItem>
              </Select>
            </FormControl> */}
          </div>
          <Button
            className={classes.saveButton}
            variant="contained" color="primary" size="small"
            onClick={handleSave}
          >
            Save
          </Button>
        </div>
      </BoxLayout>
    </div>
  )
}

const useStyles = makeStyles((theme: Theme) => ({
  saveButton: {
    width: 100,
    height: 50
  },
  topCardFlexBox: {
    margin: "auto auto",
    maxWidth: theme.breakpoints.values.md,
    minHeight: 70,
  },
  cueText: {
    marginBottom: "20px",
  },
  grid: {
    // marginTop: theme.spacing(LAYOUT_PADDING),
  },
  schedulerFooter: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  schedulerFooterInnerBox: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "left",
    alignItems: "center"
  },
  formControl: {
    margin: theme.spacing(1),
    minWidth: 200,
  },
  textField: {
    margin: "0.5rem"
  }
}));

export default RecruiterInterviewScheduler;
