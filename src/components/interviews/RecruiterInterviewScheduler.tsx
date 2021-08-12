import React from "react";
import { Avatar, Button, Card, IconButton, Typography } from "@material-ui/core";
import BoxLayout from "../BoxLayout";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { LAYOUT_PADDING } from "../../constants/styles";


const RecruiterInterviewScheduler = () => {
  const classes = useStyles();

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
            yoyoyo
          </BoxLayout>
      </div>
  )
}

const useStyles = makeStyles((theme: Theme) => ({
  topCardFlexBox: {
    display: "flex",
    margin: "auto auto",
    alignItems: "center",
    maxWidth: theme.breakpoints.values.md,
    minHeight: 100
  },
}));

export default RecruiterInterviewScheduler;
