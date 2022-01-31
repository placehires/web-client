import { Box, Checkbox, Grid, Typography } from "@mui/material";
import {
  displayFieldErrorOnMatchingError,
  ExtendedButton,
  FormikTextField,
  makeStyles
} from "@placehires/react-component-library";
import { Formik } from "formik";
import React from "react";
import * as yup from "yup";
import { COMPANY_SIZE_OPTIONS } from "../../constants/general";
import { useSignUpRecruiterMutation } from "../../generated/graphqlHooks";
import { ErrorCode, Industry } from "../../generated/graphqlTypes";
import { login, logSignUp } from "../../services/authService";
import { yupPassword } from "../../utils/validate";
import EPForm from "../EPForm";
import IndustryAutocomplete from "../input/IndustryAutocomplete";

const BusinessSignupForm = () => {
  const { classes } = useStyles();

  const [signUpRecruiter, { loading }] = useSignUpRecruiterMutation();

  return (
    <Formik
      initialValues={{
        firstName: "",
        lastName: "",
        industry: null as Industry,
        email: "",
        password: "",
        companyName: "",
        companySize: "" as unknown as number
      }}
      validationSchema={yup.object().shape({
        email: yup.string().email("Please provide a valid email"),
        password: yupPassword
      })}
      onSubmit={async (
        { email, password, firstName, lastName, industry, companyName, companySize },
        formikHelpers
      ) => {
        const signUpPromise = signUpRecruiter({
          variables: {
            userInput: {
              email,
              password,
              firstName,
              lastName,
              industry: industry._id
            },
            companyInput: {
              name: companyName,
              size: companySize
            }
          }
        });
        await displayFieldErrorOnMatchingError(
          signUpPromise,
          formikHelpers,
          "email",
          ErrorCode.CONFLICT
        );
        logSignUp();
        await login(email, password);
      }}
    >
      <EPForm className={classes.form}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <FormikTextField
              required
              autoFocus
              fullWidth
              label="Business Email Address"
              name="email"
              autoComplete="email"
            />
          </Grid>
          <Grid item xs={12}>
            <FormikTextField
              required
              fullWidth
              name="password"
              type="password"
              autoComplete="new-password"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormikTextField autoComplete="given-name" name="firstName" required fullWidth />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormikTextField required fullWidth name="lastName" autoComplete="family-name" />
          </Grid>
          <Grid item xs={12}>
            <IndustryAutocomplete required />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormikTextField name="companyName" required fullWidth />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormikTextField
              required
              fullWidth
              name="companySize"
              select
              SelectProps={{
                options: COMPANY_SIZE_OPTIONS
              }}
            />
          </Grid>
        </Grid>
        <ExtendedButton
          loaderSize={25}
          type="submit"
          fullWidth
          variant="contained"
          color="primary"
          className={classes.submit}
          loading={loading}
        >
          Sign Up
        </ExtendedButton>
        {/* TODO terms and conditions */}
        <Box display="flex" alignItems="center">
          <Checkbox />
          <Typography>&nbsp;I agree with terms and conditions.</Typography>
        </Box>
      </EPForm>
    </Formik>
  );
};

const useStyles = makeStyles()((theme) => ({
  form: {
    width: "100%"
  },
  submit: {
    margin: theme.spacing(3, 0, 2)
  }
}));

export default BusinessSignupForm;
