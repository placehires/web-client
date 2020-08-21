import React from "react";
import Typography from "@material-ui/core/Typography";
import BoxLayout from "../BoxLayout";
import { Divider, Grid, Checkbox } from "@material-ui/core";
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
  return (
      <Grid container>
        <Grid item>
            <Typography variant="subtitle2"> <strong> {guidingQuestion} </strong>  </Typography>
        </Grid>
        <Grid item container>
            {options.map((option, index) => (
                <Grid item xs={12} key={index} className={classes.textWithCheckBox}>
                    <Checkbox/>
                    <Typography> {option} </Typography>
                </Grid>
            ))
            }
        </Grid>
      </Grid>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
    textWithCheckBox: {
        display: "flex",
        flexWrap: "nowrap",
        whiteSpace: "nowrap",
        // "& svg": {
        //     marginRight: theme.spacing(1)
        // }
    }

}));

export default Question;

