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
  Button, Avatar
} from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import React, { useState } from "react";
import { navigate } from "gatsby";
import { useCreateJobMutation, usePositionsQuery, useSkillAllQuery, useCertificationAllQuery } from "../../generated/graphqlHooks";
import { separateString } from "../../utils/utils";
import { Certification, Skill } from "../../generated/graphqlTypes";
import {
  FormikRichTextField,
  FormikAutocomplete,
  FormikTextField,
  FormikDialog,
} from "@matchii-dev/react-component-library";
import BoxLayout from "../BoxLayout";
import ExtendedButton from "../ExtendedButton";
import { Form, Formik } from "formik";


import { selectOptionsToOptionNodes } from "../../utils/uiUtils";
import { EMPLOYMENT_TYPE_OPTIONS, getCompanyAvatarURL } from "../../constants/general";
//import FormikTextField from "../input/formik/FormikTextField";
import FormikAutocompleteTextField from "../input/formik/FormikAutocompleteTextField";


function getSteps(){
  return ['Main Job Form', 'Job Template', 'Start Questionnaire', 'Preview'];
}

const CreateJobForm = () => {
  const classes = useStyles();
  const [createJob, { loading }] = useCreateJobMutation();

  const { data: positionData, loading: positionLoading } = usePositionsQuery();
  const { data: skillData, loading: skillLoading } = useSkillAllQuery();
  const { data: certificationData, loading: certificationLoading } = useCertificationAllQuery();

  const skillOptions = skillData?.skills;
  const certificationOptions = certificationData?.certifications;
  const positionOptions = positionData?.positions;

  const languageOptions = ["English", "French", "Chinese", "Russian", "Italian", "German", "Vietnamese", "Bark Bark"];
  const languageLevelOptions = ["Beginner", "Basic", "Intermediate", "Fluent", "Bark Bark"];

  const [activeStep, setActiveStep] = React.useState(0);
  const [yearsOfExperience, setYearsOfExperience] = React.useState(0);

  if(!positionOptions || !skillOptions || !certificationOptions) return null;

  const mainJobForm = () => {
    return <div>
      <Grid container spacing={3}>

        <Grid item xs={12} sm={6}>
           <FormikAutocomplete
             fullWidth
             options={positionOptions}
             getOptionLabel={(option) => {
               return option.name || "";
             }}
             label="Position"
             name="position"
             loading={positionLoading}
             getOptionSelected={(opt, val) => opt._id === val._id}
           />
        </Grid>

        <Grid item xs={12} sm={6}>
          <FormikTextField required select fullWidth name="employmentType">
            {selectOptionsToOptionNodes(EMPLOYMENT_TYPE_OPTIONS)}
          </FormikTextField>
        </Grid>
        <Grid item xs={12} sm={12}>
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
            onChange={(event, value) => {
              if(typeof(value) =="number" ){
                setYearsOfExperience(value);
              }else {
                setYearsOfExperience(0);
              }
            }}
            name="yearsOfExperience"
            aria-label="Years of Experience"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormikTextField
            required
            variant="outlined"
            type="number"
            name="duration"
            label="Length of Work Period"
            fullWidth
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <FormikTextField
            required
            variant="outlined"
            type="number"
            name="salary"
            label="Desired salary per hour"
            fullWidth
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormikAutocomplete
            fullWidth
            name="language"
            label="Language"
            options={languageOptions}
            getOptionLabel={(option => {return option;})}
            getOptionSelected={(opt, val) => opt === val}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormikAutocomplete
            fullWidth
            options={languageLevelOptions}
            name="languageLevel"
            label="Language Proficiency"
            getOptionLabel={(option) => {
              return option;
            }}
            getOptionSelected={(opt, val) => opt === val}
          />
        </Grid>
        <Grid item xs={12} sm={12}>
          <FormikTextField
            required
            variant="outlined"
            multiline
            rows={4}
            rowsMax={8}
            name="location"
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
        <Grid item xs={6}>
          <FormikAutocomplete
            required
            multiple
            fullWidth
            label="Skills"
            name="skills"
            loading={certificationLoading}
            options={skillOptions || []}
            getOptionSelected={(opt, val) => opt._id === val._id}
            getOptionLabel={(option) => {
              return option.name || "";
            }}
          />
        </Grid>

        <Grid item xs={6}>
          <FormikAutocomplete
            required
            multiple
            fullWidth
            label="Certifications"
            name="certifications"
            loading={skillLoading}
            options={certificationOptions || []}
            getOptionLabel={(option) => {
              return option.name || "";
            }}
          />
        </Grid>

        <Grid item xs={12}>
          <FormikTextField
            required
            variant="outlined"
            name="description"
            label="Job Description"
            //minHeight={80}
          />
        </Grid>

        <Grid item xs={12} >
          <FormikTextField
            variant="outlined"
            multiline
            rows={4}
            rowsMax={8}
            name="qualifications"
            label="Job Qualifications"
            fullWidth
          />
        </Grid>
        <Grid item xs={12} >
          <FormikTextField
            variant="outlined"
            multiline
            rows={4}
            rowsMax={8}
            name="responsibilities"
            label="Your responsibilities"
            fullWidth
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
        return <Typography>Questionaire</Typography>
      case 3:
        return (
          <div>
            {mainJobForm()}
            {jobTemplateForm()}
          </div>
        )
      default:
        return <Typography>Dont know what this is</Typography>
    }
  }

  const steps = getSteps();

  const handleNext = () => {
    setActiveStep((activeStep) => activeStep + 1);
  }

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
      <Formik
        initialValues={{
          position: null,
          employmentType: null,
          duration: 0,
          salary: 0,
          language: "",
          languageLevel: "",
          location: "",
          description: null || "",
          skills: [],
          certifications:[]
        }}

        onSubmit={ async (values) => {
          const {
            position,
            employmentType,
            duration,
            salary,
            language,
            languageLevel,
            location,
            description,
            skills = [],
            certifications = []
          } = values;

          const jobFields = {
            positionId: position._id,
            employmentType,
            active: true,
            description,
            location,
            language,
            languageLevel,
            duration,
            salary,
            skills: skills.map((skill) => skill._id),
            certifications: certifications.map((certification) => certification._id),
            yearsOfExperience
          }

          console.log(description);

/*          const result = await createJob({
            variables: {
                jobFields
            }
          });*/
        }}
      >

        {({values, handleChange} ) => (
          <Form className={classes.form}>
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
                      className={classes.buttonArea}
                    >
                      {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </Form>
        )}
      </Formik>
    </BoxLayout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  form: {
    marginTop: theme.spacing(3),
    marginBottom: theme.spacing(3),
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
