import {
  ExtendedButton,
  findSelectedOptions,
  FormikAutocomplete,
  FormikRichTextField,
  FormikSlider,
  FormikTextField
} from "@matchii-dev/react-component-library";
import {
  Button,
  Grid,
  Step,
  StepContent,
  StepLabel,
  Stepper,
  Typography,
  useMediaQuery
} from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { Form, Formik, FormikProps } from "formik";
import ISO6391 from "iso-639-1";
import { isEqual, pick } from "lodash";
import React, { useRef } from "react";
import { EMPLOYMENT_TYPE_OPTIONS, LANGUAGE_LEVEL_OPTIONS } from "../../constants/general";
import {
  useCertificationsQuery,
  useCreateJobMutation,
  usePositionsQuery,
  useSkillsQuery
} from "../../generated/graphqlHooks";
import {
  Certification,
  EmploymentType,
  JobTemplateByPositionDocument,
  LanguageProficiencyType,
  Position,
  Skill
} from "../../generated/graphqlTypes";
import { useCustomLazyQuery } from "../../hooks/apolloHooks";

const steps = ["Basic Information", "Job Details", "Preview"];

const emptyJobDetails = {
  description: "",
  skills: [] as Skill[],
  certifications: [] as Certification[]
};

const emptyForm = {
  position: null as Position,
  employmentType: null as EmploymentType,
  duration: 0,
  salary: [10, 30],
  language: "",
  languageLevel: null as LanguageProficiencyType,
  yearsOfExperience: [0, 10],
  ...emptyJobDetails
};

const salarySliderMarks = [
  {
    value: 10,
    label: '$10'
  },
  {
    value: 30,
    label: '$30'
  }
];

const yearsOfExpSliderMarks = [
  {
    value: 0,
    label: '0'
  },
  {
    value: 10,
    label: '10'
  }
];

type JobForm = typeof emptyForm;

const CreateJobForm = () => {
  const classes = useStyles();
  const [createJob] = useCreateJobMutation();
  const isVertical = useMediaQuery("(min-width:1000px)");

  const { data: positionData, loading: positionLoading } = usePositionsQuery();
  const { data: skillData, loading: skillLoading } = useSkillsQuery();
  const { data: certificationData, loading: certificationLoading } = useCertificationsQuery();
  const skillOptions = skillData?.skills;
  const certificationOptions = certificationData?.certifications;
  const positionOptions = positionData?.positions;

  const getJobTemplate = useCustomLazyQuery(JobTemplateByPositionDocument);
  const [activeStep, setActiveStep] = React.useState(0);
  const formRef = useRef<HTMLFormElement>();

  const basicInfo = ({ values, setValues }: FormikProps<JobForm>) => {
    return (
      <div>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <FormikAutocomplete
              required
              fullWidth
              options={positionOptions || []}
              getOptionLabel={(option) => option.name || ""}
              label="Position"
              name="position"
              loading={positionLoading}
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
          <Grid item xs={12} sm={6}>
            <FormikAutocomplete
              fullWidth
              name="language"
              label="Language"
              options={ISO6391.getAllNames()}
              getOptionSelected={(opt, val) => opt === val}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormikTextField
              fullWidth
              select
              SelectProps={{
                options: LANGUAGE_LEVEL_OPTIONS
              }}
              required={values.language ? true : false}
              name="languageLevel"
              label="Language Proficiency"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormikTextField
              variant="outlined"
              type="number"
              name="duration"
              label="Length of Work Period"
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={6}/>
          <Grid item xs={12} sm={6}>
            <FormikSlider
              aria-labelledby="range-slider"
              valueLabelDisplay="auto"
              step={1}
              min={0}
              max={10}
              name="yearsOfExperience"
              marks={yearsOfExpSliderMarks}
              aria-label="Years of Experience"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormikSlider
              aria-labelledby="range-slider"
              valueLabelDisplay="auto"
              step={1}
              min={10}
              max={30}
              name="salary"
              label="Salary (hourly)"
              marks={salarySliderMarks}
              aria-label="Hourly salary"
            />
          </Grid>
        </Grid>
      </div>
    );
  };

  const jobFormBody = (formikProps: FormikProps<JobForm>) => {
    return (
      <div>
        <div>
          {getStepContent(formikProps, activeStep)}
          <div className={classes.buttonArea}>
            <Button disabled={activeStep === 0} onClick={handleBack} className={classes.backButton}>
              Back
            </Button>
            <ExtendedButton
              variant="contained"
              color="primary"
              loading={formikProps.isSubmitting}
              onClick={() => {
                if (activeStep < steps.length - 1) {
                  const nativelyValid = formRef.current.reportValidity();
                  if (nativelyValid) setActiveStep((activeStep) => activeStep + 1);
                } else {
                  formikProps.submitForm();
                }
              }}
            >
              {activeStep === steps.length - 1 ? "Finish" : "Next"}
            </ExtendedButton>
          </div>
        </div>
      </div>
    );
  };

  const jobDetailsForm = ({ values, setValues }: FormikProps<JobForm>) => {
    return (
      <div>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Button
              variant="outlined"
              color="primary"
              disabled={
                !isEqual(emptyJobDetails, pick(values, ["description", "skills", "certifications"]))
              }
              onClick={async () => {
                const jobTemplateData = await getJobTemplate({ id: values.position._id });
                if (jobTemplateData) {
                  const { description, skills, certifications } =
                    jobTemplateData.jobTemplateByPosition;
                  setValues((values) => ({
                    ...values,
                    description,
                    skills: findSelectedOptions(skills, skillOptions, "_id"),
                    certifications: findSelectedOptions(certifications, certificationOptions, "_id")
                  }));
                }
              }}
              className={classes.populateButtonArea}
            >
              Populate from template
            </Button>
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
          <Grid item xs={6}>
            <FormikAutocomplete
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
              multiple
              fullWidth
              label="Certifications"
              name="certifications"
              loading={skillLoading}
              options={certificationOptions || []}
              getOptionSelected={(opt, val) => opt._id === val._id}
              getOptionLabel={(option) => option.name || ""}
            />
          </Grid>
        </Grid>
      </div>
    );
  };

  const getStepContent = (formikProps: FormikProps<JobForm>, stepIndex: number) => {
    switch (stepIndex) {
      case 0:
        return basicInfo(formikProps);
      case 1:
        return jobDetailsForm(formikProps);
      case 2:
        return (
          <div>
            {/*{basicInfo()}*/}
            {/*{jobDetailsForm(formikProps)}*/}
          </div>
        );
      default:
        return <Typography>Dont know what this is</Typography>;
    }
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  return (
    <Formik
      initialValues={emptyForm}
      onSubmit={async (values) => {
        const {
          position,
          employmentType,
          duration,
          salary,
          language,
          languageLevel,
          description,
          skills = [],
          certifications = [],
          yearsOfExperience
        } = values;

        const jobFields = {
          positionId: position?._id,
          employmentType,
          active: true,
          description,
          language: ISO6391.getCode(language),
          languageLevel,
          duration,
          salary,
          skills: skills.map((skill) => skill._id),
          certifications: certifications.map((certification) => certification._id),
          yearsOfExperience
        };
        await createJob({
          variables: {
            jobFields
          }
        });
      }}
    >
      {(formikProps) => (
        <Form ref={formRef} className={classes.form}>
          <Stepper
            className={classes.stepper}
            activeStep={activeStep}
            orientation={isVertical ? "horizontal" : "vertical"}
          >
            {steps.map((label) => {
              return (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                  {!isVertical ? <StepContent>{jobFormBody(formikProps)}</StepContent> : null}
                </Step>
              );
            })}
          </Stepper>
          {isVertical ? jobFormBody(formikProps) : null}
        </Form>
      )}
    </Formik>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  form: {},
  stepper: {
    padding: theme.spacing(1, 0, 4)
  },
  backButton: {
    marginRight: theme.spacing(1)
  },
  buttonArea: {
    display: "flex",
    justifyContent: "flex-end",
    marginTop: theme.spacing(3)
  },
  populateButtonArea: {}
}));

export default CreateJobForm;
