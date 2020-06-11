import React, { useState } from "react";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { Grid, TextField } from "@material-ui/core";
import { useMutation } from "@apollo/react-hooks";
import { navigate } from "gatsby";
import Typography from "@material-ui/core/Typography";
import { CREATE_JOB } from "../../apollo/operations/jobOperations";
import BoxLayout from "../BoxLayout";
import LoadingButton from "../LoadingButton";
import { separateString } from "../../utils/utils";
import { CreateJobMutation, CreateJobMutationVariables } from "../../generated/graphqlTypes";

const CreateJobForm = () => {
  const classes = useStyles();
  const [formValues, setFormValues]: any = useState({});
  const [qualificationsError, setQualificationsError] = useState("");
  const [skillsError, setSkillsError] = useState("");

  const [createJob, { loading }] = useMutation<CreateJobMutation, CreateJobMutationVariables>(
    CREATE_JOB
  );

  const handleFormChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    setFormValues({ ...formValues, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { position, location, description } = formValues;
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
        skills
      }
    });
    navigate(`/app/jobs/${result.data.createJob.id}`);
  };

  return (
    <BoxLayout>
      <Typography variant="h5" align="center">
        Job Information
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
              multiline
              rows={4}
              rowsMax={6}
              name="description"
              onChange={handleFormChange}
              label="Job Description"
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
