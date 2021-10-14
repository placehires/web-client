import { Button, Typography } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import React from "react";
import BoxLayout from "../BoxLayout";

type QuestionnaireCompletedCoverProps = {
  onContinue: () => void;
};

const QuestionnaireCompletedCover: React.FC<QuestionnaireCompletedCoverProps> = ({
  onContinue
}) => {
  const classes = useStyles({});

  return (
    <BoxLayout className={classes.root}>
      <Typography variant="h3" align="center">
        You've reached the end!
      </Typography>
      <Typography variant="subtitle1" align="center">
        Your answers will be used to provide you with better matches
      </Typography>
      <div className={classes.buttonWrapper}>
        <Button color="primary" variant="contained" size="large" onClick={onContinue}>
          Finish Questionnaire
        </Button>
      </div>
    </BoxLayout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    padding: theme.spacing(6),
    marginTop: theme.spacing(-2)
  },
  buttonWrapper: {
    display: "flex",
    justifyContent: "center",
    marginTop: theme.spacing(4)
  }
}));

export default QuestionnaireCompletedCover;
