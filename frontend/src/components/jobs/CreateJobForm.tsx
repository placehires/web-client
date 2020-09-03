import React, { useState } from "react";
import { makeStyles, Theme } from "@material-ui/core/styles";
import {Grid, TextField, Slider, FormControl, FormControlLabel, Radio} from "@material-ui/core";
import { useMutation } from "@apollo/react-hooks";
import { navigate } from "gatsby";
import Typography from "@material-ui/core/Typography";
import { CREATE_JOB } from "../../apollo/operations/jobOperations";
import BoxLayout from "../BoxLayout";
import LoadingButton from "../LoadingButton";
import { separateString } from "../../utils/utils";
import { CreateJobMutation, CreateJobMutationVariables } from "../../generated/graphqlTypes";
import RadioGroup from "@material-ui/core/RadioGroup";

const CreateJobForm = () => {
  const classes = useStyles();
  const [formValues, setFormValues]: any = useState({});
  const [qualificationsError, setQualificationsError] = useState("");
  const [skillsError, setSkillsError] = useState("");
  console.log(formValues.yearsOfExperience);
  console.log(formValues);
  const [createJob, { loading }] = useMutation<CreateJobMutation, CreateJobMutationVariables>(
    CREATE_JOB
  );

  const handleFormChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    setFormValues({ ...formValues, [e.target.name]: e.target.value });
    console.log(e.target.name);
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>, value: number) => {
    // TODO: Need to get yearsOfExperience somehow from e
    setFormValues({...formValues, ["yearsOfExperience"]: value});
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
    const result = await createJob({
      variables: {
        position,
        description,
        location,
        qualifications,
        skills,
        yearsOfExperience,
        duration
      }
    });
    navigate(`/app/jobs/${result.data.createJob.id}`);
  };
  // function valuetext(value: number) {
  //   return `${value}°C`;
  // }
  const valuetext = (value: number) => `${value}°C`;

  return (
    <BoxLayout>
      <Typography variant="h4" align="center">
        <strong> Create a Job </strong>
      </Typography>
      <Typography variant="subtitle2" align="center">
        Post a job so others can see it and apply through our matching system
      </Typography>
      <form className={classes.form} onSubmit={handleSubmit}>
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
              aria-label="Years of Experinece"
            />
          </Grid>
          <Grid item xs={12}>
            <FormControl component="fieldset">
              <RadioGroup>
                <FormControlLabel value={"option"} control={<Radio />} label={"option"}/>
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
          <LoadingButton variant="contained" color="primary" type="submit" loading={loading}>
            Publish
          </LoadingButton>
        </div>
      </form>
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
