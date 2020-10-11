import {
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  FormLabel,
  Grid,
  Radio,
  RadioGroup,
  TextField,
  Typography
} from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import { graphql, useStaticQuery } from "gatsby";
import React, { ChangeEvent, useState } from "react";

import LoadingButton from "../components/LoadingButton";
import PublicLayout from "../layout/PublicLayout";
import { handleInputChangeWithName } from "../utils/utils";

const TEXT_FIELD_OPTIONS = {
  fullWidth: true,
  InputLabelProps: {
    shrink: true
  }
};

const IMAGE_QUERY = graphql`
  query {
    headerImage: file(relativePath: { eq: "contactUs.png" }) {
      ...fluidImage
    }
  }
`;

const ContactUs = () => {
  const classes = useStyles();
  const imagesQueryResult = useStaticQuery(IMAGE_QUERY);
  const headerImage = imagesQueryResult.headerImage.childImageSharp.fluid;
  const [contactInfo, setContactInfo] = useState({});

  const handleInputChange = (e: ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    handleInputChangeWithName(e, contactInfo, setContactInfo);
  };

  return (
    <PublicLayout headerImage={headerImage} headerPageTitle="Contact Us">
      <div className={classes.bodyWrapper}>
        <Typography variant="h3">Your Information</Typography>
        <form>
          <FormControl component="fieldset" className={classes.userTypeForm}>
            <FormLabel component="legend">Are you an applicant or a restaurant?</FormLabel>
            <RadioGroup row name="userType" onChange={handleInputChange}>
              <FormControlLabel
                value="applicant"
                control={<Radio color="primary" />}
                label="Applicant"
              />
              <FormControlLabel
                value="recruiter"
                control={<Radio color="primary" />}
                label="Recruiter"
              />
            </RadioGroup>
          </FormControl>
          <Grid container spacing={4}>
            <Grid item xs={12} sm={6}>
              <TextField
                onChange={handleInputChange}
                autoComplete="given-name"
                name="firstName"
                required
                label="First Name"
                placeholder="Enter your first name"
                {...TEXT_FIELD_OPTIONS}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                onChange={handleInputChange}
                required
                label="Last Name"
                name="lastName"
                autoComplete="family-name"
                placeholder="Enter your last name"
                {...TEXT_FIELD_OPTIONS}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                onChange={handleInputChange}
                required
                label="Email"
                name="email"
                autoComplete="email"
                placeholder="Enter your email"
                {...TEXT_FIELD_OPTIONS}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                onChange={handleInputChange}
                autoComplete="tel-national"
                name="phoneNumber"
                label="Phone Number"
                placeholder="Enter your phone number"
                {...TEXT_FIELD_OPTIONS}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                onChange={handleInputChange}
                autoComplete="tel-national"
                name="comments"
                label="Comments"
                multiline
                rows={4}
                variant="outlined"
                className={classes.textArea}
                {...TEXT_FIELD_OPTIONS}
                InputProps={{
                  notched: false
                }}
              />
              <FormGroup>
                <FormControlLabel
                  control={
                    <Checkbox
                      // checked={state.checkedA} onChange={handleChange}
                      name="checkedA"
                      color="primary"
                    />
                  }
                  label="I would like to participate in the testing phase to improve Matchii."
                />
                <FormControlLabel
                  control={
                    <Checkbox
                      // checked={state.checkedB}
                      // onChange={handleChange}
                      name="checkedB"
                      color="primary"
                    />
                  }
                  label="I would like to receive updates on Matchii."
                />
              </FormGroup>
              <LoadingButton
                type="submit"
                color="primary"
                variant="contained"
                loading={false}
                size="large"
                className={classes.submit}
              >
                Submit
              </LoadingButton>
            </Grid>
          </Grid>
        </form>
      </div>
    </PublicLayout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  bodyWrapper: {
    padding: theme.spacing(4, 0)
  },
  userTypeForm: {
    margin: theme.spacing(2, 0)
  },
  textArea: {
    marginBottom: theme.spacing(2),
    "& .MuiInputLabel-outlined.MuiInputLabel-shrink": {
      transform: "translate(0, -6px) scale(0.75)"
    },
    "& .MuiOutlinedInput-multiline": {
      marginTop: theme.spacing(2)
    }
  },
  submit: {
    marginTop: theme.spacing(2)
  }
}));

export default ContactUs;
