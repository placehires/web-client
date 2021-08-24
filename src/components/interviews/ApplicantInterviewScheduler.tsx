import React, { useState } from "react";
import { Avatar, Button, Card, Grid, IconButton, Typography } from "@material-ui/core";
import BoxLayout from "../BoxLayout";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { LAYOUT_PADDING } from "../../constants/styles";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const ApplicantInterviewScheduler = () => {

  const classes = useStyles();
  const duration = "15 minutes"
  const location = "15 Dundas St. Ontario L5S 5M3"
  const description = "The Team reviewed your CV and they would love to schedule a quick 15 min phone call with you."
  let interviewer = "David Nicolson"
  let restaurant = "Bar Burrito"

  const [startDate, setStartDate] = useState(new Date());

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
                Duration: {duration}
              </Typography>
              <Typography variant="body1">
                Location: {location}
              </Typography>
              <Typography variant="body1">
                Description: {description}
              </Typography>
            </Grid>

            <Grid item xs={8}>
              <Typography variant="h6">
                Select a Date & Time
              </Typography>
              <Typography variant="subtitle1">
                Pick an available time slot
              </Typography>
              <br/>
              <DatePicker
                selected={startDate}
                onChange={(date: Date) => setStartDate(date)}
                inline
              />
            </Grid>

          </Grid>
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
}));

export default ApplicantInterviewScheduler;
