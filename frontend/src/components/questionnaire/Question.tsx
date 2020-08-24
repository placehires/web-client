import React from "react";
import Typography from "@material-ui/core/Typography";
import BoxLayout from "../BoxLayout";
import { Divider, Grid, Checkbox, Radio, RadioGroup,
    FormLabel, FormControl, FormControlLabel } from "@material-ui/core";
import {makeStyles, Theme} from "@material-ui/core/styles";

type QuestionProps = {
    index: number;
    question: string;
    guidingQuestion: string;
    options: string[];

};

const Question: React.FC<QuestionProps> = ({ index, question, guidingQuestion, options}) => {
  return (
    <BoxLayout>
        <DescriptionSection index={index} description={question}/>
        <Divider/>
        <OptionsSection guidingQuestion={guidingQuestion} options={options}/>
    </BoxLayout>
  );
};

type DescriptionSectionProps = {
  index: number;
  description: string;
};

const DescriptionSection: React.FC<DescriptionSectionProps> = ({ index, description}) => {
  return (
      <Grid container>
          <Grid item xs={12}>
              <Typography variant="h4" > Question {index} </Typography>
          </Grid>
          <Grid item>
              <Typography> {description} </Typography>
          </Grid>
      </Grid>
  );
};

type OptionsSectionsProps = {
    guidingQuestion: string;
    options: string[];
};

const OptionsSection: React.FC<OptionsSectionsProps> = ({guidingQuestion, options}) => {
  const classes= useStyles();
  const [value, setValue] = React.useState(options[0]);
  console.log(value);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      setValue((event.target as HTMLInputElement).value);
  };
  return (
      <Grid container>
        <Grid item>
            <Typography variant="subtitle2" className={classes.guidingQuestion}> <strong> {guidingQuestion} </strong>  </Typography>
        </Grid>
        <Grid item xs={12}>
            <FormControl component="fieldset">
                <RadioGroup value={value} onChange={handleChange}>
                    {options.map((option,index) => (
                        <FormControlLabel value={option} control={<Radio />} label={option}/>
                    ))}
                </RadioGroup>
            </FormControl>
        </Grid>
      </Grid>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
    guidingQuestion: {
        padding: theme.spacing(2)
    }

}));

export default Question;

