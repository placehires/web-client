import { ExtendedButton } from "@matchii-dev/react-component-library";
import {
  FormControl,
  FormControlLabel,
  Grid,
  Radio,
  RadioGroup,
  Slider,
  TextField,
  Typography,
  Step,
  Stepper,
  StepLabel,
  Button
} from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { navigate } from "gatsby";
import React, { useState } from "react";
import { useCreateJobMutation } from "../../generated/graphqlHooks";
import { EmploymentType } from "../../generated/graphqlTypes";
import { handleInputChangeWithName } from "../../utils/inputUtils";
import { separateString } from "../../utils/utils";
import BoxLayout from "../BoxLayout";

function getSteps(){
  return ['Main Job Form', 'Job Template', 'Start Questionnaire', 'Preview'];
}

const CreateJobForm = () => {
  const classes = useStyles();
  const [formValues, setFormValues]: any = useState({ yearsOfExperience: 0 });
  const [qualificationsError, setQualificationsError] = useState("");
  const [skillsError, setSkillsError] = useState("");
  const [createJob, { loading }] = useCreateJobMutation();

  const [activeStep, setActiveStep] = React.useState(0);

  const mainJobForm = () => {
    return <div>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <TextField
            required
            variant="outlined"
            name="position"
            onChange={handleFormChange}
            label="Position Type"
            fullWidth
          />
        </Grid>
        <Grid item xs={12}>
          <Typography> Years of Experience </Typography>
          <Slider
            defaultValue={0}
            getAriaValueText={valuetext}
            aria-labelledby="discrete-slider"
            valueLabelDisplay="auto"
            step={1}
            marks
            min={0}
            max={10}
            onChange={handleSliderChange}
            name="yearsOfExperience"
            aria-label="Years of Experience"
          />
        </Grid>
        <Grid item xs={12} sm={12}>
          <TextField
            required
            variant="outlined"
            name="skills"
            value={formValues.skills || ""}
            error={!!skillsError}
            helperText={skillsError}
            onChange={handleFormChange}
            label="Required Job Skills (skill 1, skill2, ...)"
            fullWidth
          />
        </Grid>
      </Grid>
    </div>
  }

  const jobTemplateForm = () => {
    return <div>
      <Grid item xs={12}>
        <FormControl component="fieldset">
          <RadioGroup>
            <FormControlLabel value={"option"} control={<Radio />} label={"option"} />
          </RadioGroup>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={12}>
        <TextField
          required
          variant="outlined"
          multiline
          rows={4}
          rowsMax={6}
          name="description"
          onChange={handleFormChange}
          label="Job Description"
          fullWidth
        />
      </Grid>
      <Grid item xs={12}>
        <TextField
          required
          type="number"
          variant="outlined"
          name="duration"
          onChange={handleFormChange}
          label="Length of Work Period"
          fullWidth
        />
      </Grid>
      <Grid item xs={12} sm={12}>
        <TextField
          required
          variant="outlined"
          multiline
          rows={4}
          rowsMax={8}
          name="qualifications"
          value={formValues.qualifications || ""}
          error={!!qualificationsError}
          helperText={qualificationsError}
          onChange={handleFormChange}
          label="Required Job Qualifications (1 per line)"
          fullWidth
        />
      </Grid>
    </div>
  }

  const getStepContent = (stepIndex: number) => {
    switch (stepIndex) {
      case 0:
        return mainJobForm();
      case 1:
        return jobTemplateForm();
      case 2:
        return mainJobForm();
      case 3:
        return <Typography>Job Template</Typography>
      default:
        return <Typography>Dont know what this is</Typography>
    }
  }

  const steps = getSteps();

  const handleNext = () => {
    setActiveStep((activeStep) => activeStep + 1);
  }

  const handleFormChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    handleInputChangeWithName(e, formValues, setFormValues);
  };

  const handleSliderChange = (_: any, value: number) => {
    setFormValues({ ...formValues, yearsOfExperience: value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { position, location, description } = formValues;
    const yearsOfExperience = parseInt(formValues.yearsOfExperience);
    const duration = parseInt(formValues.duration);
    const qualifications = separateString(formValues.qualifications, "\n");
    const skills = separateString(formValues.skills);
    if (!skills.length) {
      setFormValues({ ...formValues, skills: "" });
      return setSkillsError("Please provide some skills");
    }
    setSkillsError("");
    if (!qualifications.length) {
      setFormValues({ ...formValues, qualifications: "" });
      return setQualificationsError("Please provide some qualifications");
    }
    setQualificationsError("");
    console.log(
      position,
      description,
      location,
      qualifications,
      skills,
      yearsOfExperience,
      duration
    )
/*    const result = await createJob({
      variables: {
        jobFields: {
          positionId: position, //TODO: update
          employmentType: EmploymentType.INTERN,
          description,
          location,
          skills,
          yearsOfExperience,
          duration
        }
      }
    });*/
    //navigate(`/app/jobs/${result.data.createJob._id}`);
  };

  const valuetext = (value: number) => `${value}°C`;

  return (
    <BoxLayout>
      <Typography variant="h4" align="center">
        <strong> Create a Job </strong>
      </Typography>
      <Typography variant="subtitle2" align="center">
        Post a job so others can see it and apply through our matching system
      </Typography>
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          return (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      <form className={classes.form} onSubmit={handleSubmit}>
        <div>
          {activeStep === steps.length ? (
            <div>
              <Typography >
                All steps completed - you're finished
              </Typography>
              <ExtendedButton variant="contained" color="primary" type="submit" loading={loading}>
                Publish
              </ExtendedButton>
            </div>
          ) : (
            <div>
              {getStepContent(activeStep)}
              <div>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleNext}
                >
                  {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
                </Button>
              </div>
            </div>
          )}
        </div>
      </form>

      {/*      <form className={classes.form} onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <TextField
              required
              variant="outlined"
              name="position"
              onChange={handleFormChange}
              label="Position Type"
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              required
              variant="outlined"
              name="location"
              onChange={handleFormChange}
              label="Job Location"
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={12}>
            <TextField
              required
              variant="outlined"
              name="company"
              onChange={handleFormChange}
              label="Company"
              fullWidth
            />
          </Grid>
          <Grid item xs={12}>
            <Typography> Years of Experience </Typography>
            <Slider
              defaultValue={0}
              getAriaValueText={valuetext}
              aria-labelledby="discrete-slider"
              valueLabelDisplay="auto"
              step={1}
              marks
              min={0}
              max={10}
              onChange={handleSliderChange}
              name="yearsOfExperience"
              aria-label="Years of Experience"
            />
          </Grid>
          <Grid item xs={12}>
            <FormControl component="fieldset">
              <RadioGroup>
                <FormControlLabel value={"option"} control={<Radio />} label={"option"} />
              </RadioGroup>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={12}>
            <TextField
              required
              variant="outlined"
              multiline
              rows={4}
              rowsMax={6}
              name="description"
              onChange={handleFormChange}
              label="Job Description"
              fullWidth
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              required
              type="number"
              variant="outlined"
              name="duration"
              onChange={handleFormChange}
              label="Length of Work Period"
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={12}>
            <TextField
              required
              variant="outlined"
              multiline
              rows={4}
              rowsMax={8}
              name="qualifications"
              value={formValues.qualifications || ""}
              error={!!qualificationsError}
              helperText={qualificationsError}
              onChange={handleFormChange}
              label="Required Job Qualifications (1 per line)"
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={12}>
            <TextField
              required
              variant="outlined"
              name="skills"
              value={formValues.skills || ""}
              error={!!skillsError}
              helperText={skillsError}
              onChange={handleFormChange}
              label="Required Job Skills (skill 1, skill2, ...)"
              fullWidth
            />
          </Grid>
        </Grid>
        <div className={classes.buttonArea}>
          <ExtendedButton variant="contained" color="primary" type="submit" loading={loading}>
            Publish
          </ExtendedButton>
        </div>
      </form>*/}
    </BoxLayout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  form: {
    marginTop: theme.spacing(3)
  },
  buttonArea: {
    display: "flex",
    justifyContent: "flex-end",
    marginTop: theme.spacing(3)
  }
}));

export default CreateJobForm;
