import { makeStyles } from "@matchii-dev/react-component-library";
import { Button, Hidden, Typography } from "@mui/material";
import { Link } from "gatsby";
import React from "react";
import BoxLayout from "../BoxLayout";
import CircularProgressWithLabel from "../progress/CircularProgressWithLabel";

type QuestionnaireBoxProps = {
  progressValue: number;
};

const QuestionnaireBox: React.FC<QuestionnaireBoxProps> = ({ progressValue }) => {
  const { classes } = useStyles();

  return (
    <BoxLayout className={classes.matchingApplicationWrapper}>
      <CircularProgressWithLabel
        value={progressValue}
        color="inherit"
        backgroundColor="default"
        xsSize={135}
      />
      <div>
        <Typography variant="h6" className={classes.matchingApplicationText} gutterBottom>
          Matching Application
        </Typography>
        <Typography variant="body1">
          <Hidden lgDown>
            Complete the application for accurate matching. By fulfilling one <br />
            application, you can get matched with others.
          </Hidden>
        </Typography>
      </div>
      <Button
        component={Link}
        to="/app/questionnaire"
        variant="contained"
        className={classes.questionnaireButton}
      >
        <Typography noWrap color="primary">
          {progressValue ? "Resume" : "Start"}
        </Typography>
      </Button>
    </BoxLayout>
  );
};

const useStyles = makeStyles()((theme) => ({
  matchingApplicationWrapper: {
    backgroundColor: "#513291",
    border: "1px solid #BCBCBC",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    color: "#fff"
  },
  matchingApplicationText: {
    [theme.breakpoints.only("xs")]: {
      width: "min-content",
      textAlign: "center"
    }
  },
  questionnaireButton: {
    backgroundColor: "#fff",
    textTransform: "none"
  }
}));

export default QuestionnaireBox;
