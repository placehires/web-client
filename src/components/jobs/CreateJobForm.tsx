import {
  ExtendedButton,
  FormikAutocomplete,
  FormikRichTextField,
  FormikTextField,
  FormikSlider,
  findSelectedOptions, getInitialValues, findSelectedOption
} from "@matchii-dev/react-component-library";
import {
  Button,
  Grid,
  Slider,
  Step,
  StepContent,
  StepLabel,
  Stepper,
  Typography,
  useMediaQuery
} from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { Form, Formik, useFormikContext } from "formik";
import React from "react";
import { EMPLOYMENT_TYPE_OPTIONS } from "../../constants/general";
import {
  useCertificationsQuery,
  useCreateJobMutation,
  usePositionsQuery,
  useSkillsQuery,
  useJobTemplateByPositionQuery, useJobTemplateByPositionLazyQuery
} from "../../generated/graphqlHooks";
import BoxLayout from "../BoxLayout";

function getSteps() {
  return ["Main Job Form", "Job Template", "Start Questionnaire", "Preview"];
}

function populate() {
  const { setFieldValue } = useFormikContext();
  setFieldValue("qualifications","Ha Ha Ha");
}


const CreateJobForm = () => {
  const classes = useStyles();
  const [createJob, { loading }] = useCreateJobMutation();
  const isVertical = useMediaQuery("(min-width:1000px)");

  const { data: positionData, loading: positionLoading } = usePositionsQuery();
  const { data: skillData, loading: skillLoading } = useSkillsQuery();
  const { data: certificationData, loading: certificationLoading } = useCertificationsQuery();
  const skillOptions = skillData?.skills;
  const certificationOptions = certificationData?.certifications;
  const positionOptions = positionData?.positions;
  const [positionID, setPositionID] = React.useState("");

  const [populated, setPopulated] = React.useState(false);




  const [getJobTemplate, {data: jobTemplateData, loading: jobTemplateLoading}] = useJobTemplateByPositionLazyQuery(
    {variables: {id: positionID}}
  );


  const languageOptions = [
    "English",
    "French",
    "Chinese",
    "Russian",
    "Italian",
    "German",
    "Vietnamese",
    "Bark Bark"
  ];
  const languageLevelOptions = ["Beginner", "Basic", "Intermediate", "Fluent", "Bark Bark"];

  const [activeStep, setActiveStep] = React.useState(0);
  const [yearsOfExperience, setYearsOfExperience] = React.useState(0);

  if (!positionOptions || !skillOptions || !certificationOptions) return null;


  const mainJobForm = () => {
    return (
      <div>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <FormikAutocomplete
              fullWidth
              options={positionOptions}
              getOptionLabel={(option) => {
                setPositionID(option._id);
                return option.name || "";
              }}
              label="Position"
              name="position"
              loading={positionLoading}
              getOptionSelected={(opt, val) => opt._id === val._id}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <FormikTextField
              required
              select
              fullWidth
              name="employmentType"
              SelectProps={{
                options: EMPLOYMENT_TYPE_OPTIONS
              }}
            />
          </Grid>
          <Grid item xs={12} sm={12}>
            <FormikSlider
              defaultValue={0}
              getAriaValueText={valuetext}
              aria-labelledby="discrete-slider"
              valueLabelDisplay="auto"
              step={1}
              marks
              min={0}
              max={10}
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
              getOptionLabel={(option) => {
                return option;
              }}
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
    );
  };




  const jobFormBody = () => {

    return (
      <div>
        {activeStep === steps.length ? (
          <div>
            <Typography>All steps completed - you're finished</Typography>
            <ExtendedButton variant="contained" color="primary" type="submit" loading={loading}>
              Publish
            </ExtendedButton>
          </div>
        ) : (
          <div>
            {getStepContent(activeStep)}
            <Button
              variant="contained"
              color="primary"
              onClick={handleNext}
              className={classes.buttonArea}
            >
              {activeStep === steps.length - 1 ? "Finish" : "Next"}
            </Button>
          </div>
        )}
      </div>
    );
  };

  const jobTemplateForm = () => {

    return (
      <div>
        <Grid container spacing={3}>
          <Grid item xs={6}>
            <FormikAutocomplete
              required
              multiple
              fullWidth
              label="Skills"
              name="skills"
              loading={certificationLoading}
              //defaultValue={}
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
            <FormikRichTextField
              required
              variant="outlined"
              name="description"
              label="Job Description"
              minHeight={80}
            />
          </Grid>

          <Grid item xs={12}>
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
          <Grid item xs={12}>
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

          <Grid>
            <div>
              <Button
                variant="contained"
                color="primary"
                disabled={(positionID) ? false : true}
                onClick={() => {

                  if(positionID){
                    setPopulated(true);
                    getJobTemplate();
                    console.log((findSelectedOptions(jobTemplateData?.jobTemplateByPosition.skills, skillOptions, "_id")));
                  }else{
                    console.log("No position selected");
                  }
                }}
                className={classes.populateButtonArea}
              >
                Populate from template
              </Button>
            </div>
          </Grid>
        </Grid>
      </div>
    );
  };

  const getStepContent = (stepIndex: number) => {
    switch (stepIndex) {
      case 0:
        return mainJobForm();
      case 1:
        return jobTemplateForm();
      case 2:
        return <Typography>Questionaire</Typography>;
      case 3:
        return (
          <div>
            {mainJobForm()}
            {jobTemplateForm()}
          </div>
        );
      default:
        return <Typography>Dont know what this is</Typography>;
    }
  };

  const steps = getSteps();

  const handleNext = () => {
    setActiveStep((activeStep) => activeStep + 1);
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
      <Formik
        enableReinitialize
        initialValues={{
          position: populated ? (findSelectedOption(positionID, positionOptions, "_id")) : (null) || null,
          employmentType: null,
          duration: 0,
          salary: 0,
          language: "",
          languageLevel: "",
          location: "",
          description: populated ? (jobTemplateData?.jobTemplateByPosition.description) : ("") || "",  //null || "",
          qualifications: "",
          skills: populated ? (findSelectedOptions(jobTemplateData?.jobTemplateByPosition.skills, skillOptions, "_id")) : ([]) || [],
          certifications: populated ? (findSelectedOptions(jobTemplateData?.jobTemplateByPosition.certifications, certificationOptions, "_id")) : ([]) || []
        }}
        onSubmit={async (values) => {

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
            positionId: position?._id,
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
          };

          const result = await createJob({
            variables: {
                jobFields
            }
          });
        }}
      >
        <Form className={classes.form}>
          <Stepper activeStep={activeStep} orientation={isVertical ? "horizontal" : "vertical"}>
            {steps.map((label, index) => {
              return (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                  {!isVertical ? <StepContent>{jobFormBody()}</StepContent> : null}
                </Step>
              );
            })}
          </Stepper>
          {isVertical ? jobFormBody() : null}
        </Form>
      </Formik>
    </BoxLayout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  form: {
    marginTop: theme.spacing(3),
    marginBottom: theme.spacing(3),
    marginInline: theme.spacing(3),
    marginLeft: theme.spacing(3)
  },
  buttonArea: {
    display: "inline",
    justifyContent: "flex-end",
    marginTop: theme.spacing(3),
    marginLeft: theme.spacing(0.5)
  },
  populateButtonArea: {
    display: "inline",
    justifyContent: "flex-end",
    marginTop: theme.spacing(3),
    marginLeft: theme.spacing(2)
  }
}));

export default CreateJobForm;
