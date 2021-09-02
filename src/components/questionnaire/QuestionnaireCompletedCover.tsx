import { Typography } from "@material-ui/core";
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
    </BoxLayout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    padding: theme.spacing(6),
    marginTop: theme.spacing(-2)
  }
}));

export default QuestionnaireCompletedCover;
