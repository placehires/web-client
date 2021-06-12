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
import React, { useState } from "react";
import { useCreateJobMutation, usePositionsQuery, useSkillAllQuery, useCertificationAllQuery } from "../../generated/graphqlHooks";
import { handleInputChangeWithName } from "../../utils/inputUtils";
import { separateString } from "../../utils/utils";
import { Certification, Skill } from "../../generated/graphqlTypes";
import BoxLayout from "../BoxLayout";

import { selectOptionsToOptionNodes } from "../../utils/uiUtils";
import { EMPLOYMENT_TYPE_OPTIONS } from "../../constants/general";
import { Autocomplete } from "@material-ui/lab";
import { Field } from "formik";
import { FieldProps } from "formik/dist/Field";


function getSteps(){
  return ['Main Job Form', 'Job Template', 'Start Questionnaire', 'Preview'];
}

const CreateJobForm = () => {
  const classes = useStyles();
  const [formValues, setFormValues]: any = useState({ yearsOfExperience: 0 });
  const [qualificationsError, setQualificationsError] = useState("");
  const [skillsError, setSkillsError] = useState("");
  const [createJob, { loading }] = useCreateJobMutation();
  const [skills, setSkills] = useState<(Skill | string) []>();
  const [certifications, setCertifications] = useState<(Certification | string) []>();
  const { data: positionData, loading: positionLoading } = usePositionsQuery();
  const { data: skillData, loading: skillLoading } = useSkillAllQuery();
  const { data: certificationData, loading: certificationLoading } = useCertificationAllQuery();
  const skillOptions = skillData?.skills;
  const certificationOptions = certificationData?.certifications;
  const positionOptions = positionData?.positions;

  const languageOptions = ["English", "French", "Chinese", "Russian", "Italian", "German", "Vietnamese", "Bark Bark"];

  const languageLevelOptions = ["Beginner", "Basic", "Intermediate", "Fluent", "Bark Bark"];

  const [activeStep, setActiveStep] = React.useState(0);

  if(!positionOptions || !skillOptions || !certificationOptions) return null;

  const mainJobForm = () => {
    return <div>
      <Grid container spacing={3}>

        <Grid item xs={12} sm={6}>
           <Autocomplete
             options={positionOptions}
             getOptionLabel={(option) => {
               return option.name || "";
             }}
             onChange={(event, value) => {
               setFormValues({
                 ...formValues,
                 ['position'] : value
               })
             }}
             loading={positionLoading}
             getOptionSelected={(opt, val) => opt._id === val._id}
             renderInput={(params) => (
               <TextField
                 {...params}
                 name="position"
                 label="Position"
                 variant="outlined"
               />
               )}
           />
        </Grid>

        <Grid item xs={12} sm={8}>
          <TextField required select fullWidth onChange={handleFormChange} name="employmentType">
            {selectOptionsToOptionNodes(EMPLOYMENT_TYPE_OPTIONS)}
          </TextField>
        </Grid>
        <Grid item xs={12} sm={10}>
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
          <TextField
            required
            type="number"
            variant="outlined"
            name="duration"
            onChange={handleFormChange}
            label="Length of Work Period"
          />
          <TextField
            type="number"
            variant="outlined"
            name="salary"
            onChange={handleFormChange}
            label="Desired salary per hour"
          />
        </Grid>
        <Grid item xs={12} sm={12}>
          <Autocomplete
            options={languageOptions}
            getOptionLabel={(option) => {
              return option;
            }}
            onChange={(event, value) => {
              setFormValues({
                ...formValues,
                ['language'] : value
              })
            }}
            getOptionSelected={(opt, val) => opt === val}
            renderInput={(params) => (
              <TextField
                {...params}
                name="language"
                label="Language"
                variant="outlined"
              />
            )}
          />
          <Autocomplete
            options={languageLevelOptions}
            getOptionLabel={(option) => {
              return option;
            }}
            onChange={(event, value) => {
              setFormValues({
                ...formValues,
                ['languageLevel'] : value
              })
            }}
            getOptionSelected={(opt, val) => opt === val}
            renderInput={(params) => (
              <TextField
                {...params}
                name="languageLevel"
                label="Language Level"
                variant="outlined"
              />
            )}
          />
        </Grid>
        <Grid item xs={12} sm={12}>
          <TextField
            required
            variant="outlined"
            multiline
            rows={4}
            rowsMax={6}
            name="location"
            onChange={handleFormChange}
            label="Location"
            fullWidth
          />
        </Grid>
      </Grid>
    </div>
  }

  const jobTemplateForm = () => {
    return <div>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <TextField
            required
            variant="outlined"
            multiline
            rows={4}
            rowsMax={6}
            onChange={handleFormChange}
            name="description"
            label="Job Description"
            fullWidth
          />
        </Grid>

        <Grid item xs={12} >
          <TextField
            required
            variant="outlined"
            multiline
            rows={4}
            rowsMax={8}
            onChange={handleFormChange}
            name="qualifications"
            label="Required Job Qualifications (1 per line)"
            fullWidth
          />
        </Grid>
        <Grid item xs={12} >
          <TextField
            required
            variant="outlined"
            multiline
            rows={4}
            rowsMax={8}
            onChange={handleFormChange}
            name="responsibilities"
            label="Your responsibilities"
            fullWidth
          />
        </Grid>

        <Grid item xs={6}>
          <Autocomplete
            multiple
            id="skills"
            options={skillOptions}
            getOptionLabel={(option) => {
              if(typeof(option) != "string"){
                return option.name;
              }else{
                return "";
              }
            }}
            onChange={(event, value) => {
              setSkills(value);
            }}
            value={skills}
            style={{ width: 300 }}
            renderInput={(params) => (
              <TextField {...params} label="Skills" variant="outlined" />
            )}
            /*options={skillOptions}
            multiple
            fullWidth
            value={skills}
            getOptionLabel={(option) => {
              return option.name || "";
            }}
            onChange={(event, value) => {
/!*              setFormValues({
                ...formValues,
                ['skills'] : value
              })*!/
              setSkills(value);
            }}
            loading={skillLoading}
            getOptionSelected={(opt, val) => opt._id === val._id}
            renderInput={(params) => (
              <TextField
                {...params}
                name="skills"
                label="Skills"
                variant="outlined"
              />
            )}*/
          />
        </Grid>

        <Grid item xs={6}>
          <Autocomplete
            multiple
            id="certifications"
            options={certificationOptions}
            getOptionLabel={(option) => {
              if(typeof(option) != "string"){
                return option.name;
              }else{
                return "";
              }
            }}
            onChange={(event, value) => {
              setCertifications(value);
            }}
            value={certifications}
            style={{ width: 300 }}
            renderInput={(params) => (
              <TextField {...params} label="Certifications" variant="outlined" />
            )}

/*            multiple
            options = {certificationOptions || [] }
            getOptionLabel={(option) => {
              return option.name || "";
            }}
            onChange={(event, value) => {
              setFormValues({
                ...formValues,
                ['certifications'] : value
              })
            }}
            getOptionSelected={(opt, val) => opt._id === val._id}
            value={formValues.certifications}
            loading={certificationLoading}
            renderInput={(params) => (
              <TextField
                {...params}
                name="certifications"
                label="Certifications"
                variant="outlined"
              />
            )}*/
          />
        </Grid>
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
        return <Typography>Job Template</Typography>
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

    console.log(position);

    const yearsOfExperience = parseInt(formValues.yearsOfExperience);
    const duration = parseInt(formValues.duration);
    const qualifications = separateString(formValues.qualifications, "\n");
    const skills = separateString(formValues.skills);
    const certifications = separateString(formValues.certifications);
    if (!skills.length) {
      setFormValues({ ...formValues, skills: "" });
      return setSkillsError("Please provide some skills");
    }
    if (!certifications.length) {
      setFormValues({ ...formValues, certifications: "" });
      return setSkillsError("Please provide some skills");
    }
    setSkillsError("");
    if (!qualifications.length) {
      setFormValues({ ...formValues, qualifications: "" });
      return setQualificationsError("Please provide some qualifications");
    }
    setQualificationsError("");
    console.log(
      //positionType,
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
    </BoxLayout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  form: {
    marginTop: theme.spacing(3),
    marginInline: theme.spacing(3),
    marginLeft: theme.spacing(3),
  },
  buttonArea: {
    display: "flex",
    justifyContent: "flex-end",
    marginTop: theme.spacing(3)
  }
}));

export default CreateJobForm;
