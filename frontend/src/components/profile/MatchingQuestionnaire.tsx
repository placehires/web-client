import withAuthentication, { AuthInjectedProps } from "../../hocs/withAuthentication";
import { Card, CardHeader, CardContent, Button, Typography, Theme } from "@material-ui/core";
import React from "react";
import { CircularProgress, Box } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";

interface MatchingQuestionnaireProps extends AuthInjectedProps {
  value: number;
}

const MatchingQuestionnaire: React.FC<MatchingQuestionnaireProps> = ({ value }) => {
  const classes = useStyles();
  return (
    <Card className={classes.card}>
      <CardHeader title="Matching Questionnaire" maxWidth={600} />
      <CardContent>
        {/*<CircularProgress variant="static" value={75} thickness={8} size={150} />*/}
        <Box position="relative" display="inline-flex">
          <CircularProgress variant="static" value={75} thickness={8} size={150} />
          <Box
            top={0}
            left={0}
            bottom={0}
            right={0}
            position="absolute"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <Typography variant="caption" component="div">{`${Math.round(value)}%`}</Typography>
          </Box>
        </Box>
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

export default withAuthentication(MatchingQuestionnaire);
