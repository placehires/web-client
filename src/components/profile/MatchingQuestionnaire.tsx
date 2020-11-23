import { Button, Card, CardContent, CardHeader, Theme, Typography } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import React from "react";

import CircularProgressWithLabel from "../progress/CircularProgressWithLabel";

interface MatchingQuestionnaireProps {
  value: number;
}

const MatchingQuestionnaire: React.FC<MatchingQuestionnaireProps> = ({ value }) => {
  const classes = useStyles();

  return (
    <Card className={classes.card}>
      <CardHeader title="Matching Questionnaire" />
      <CardContent>
        <CircularProgressWithLabel value={value} />
        <Typography> Complete the Questionnaire for accurate matching </Typography>
        <Button variant="contained"> Continue </Button>
      </CardContent>
    </Card>
  );
};

export const useStyles = makeStyles((theme: Theme) => ({
  card: {
    height: 400,
    width: 250
  }
}));

export default MatchingQuestionnaire;
