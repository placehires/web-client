import { Divider, FormControl, FormControlLabel, Grid, Radio, RadioGroup } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import React from "react";

import BoxLayout from "../BoxLayout";

type QuestionProps = {
  questionNumber: number;
  question: string;
  guidingQuestion: string;
  options: string[];
};

const Question: React.FC<QuestionProps> = ({
  questionNumber,
  question,
  guidingQuestion,
  options
}) => {
  const classes = useStyles();
  const [value, setValue] = React.useState(options[0]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue((event.target as HTMLInputElement).value);
  };

  return (
    <BoxLayout>
      <Typography variant="h5" gutterBottom>
        {" "}
        Question {questionNumber}{" "}
      </Typography>
      <Typography className={classes.description}> {question} </Typography>
      <Divider className={classes.divider} />
      <Grid container>
        <Grid item>
          <Typography className={classes.guidingQuestion}>{guidingQuestion}</Typography>
        </Grid>
        <Grid item xs={12}>
          <FormControl component="fieldset">
            <RadioGroup value={value} onChange={handleChange}>
              {options.map((option, index) => (
                <FormControlLabel
                  key={index}
                  value={option}
                  control={<Radio color="primary" />}
                  label={option}
                />
              ))}
            </RadioGroup>
          </FormControl>
        </Grid>
      </Grid>
    </BoxLayout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  guidingQuestion: {
    paddingBottom: theme.spacing(1),
    fontWeight: 600
  },
  description: {
    borderLeft: `6px solid ${theme.palette.primary.main}`,
    paddingLeft: theme.spacing(2)
  },
  divider: {
    margin: theme.spacing(2, 0)
  }
}));

export default Question;
