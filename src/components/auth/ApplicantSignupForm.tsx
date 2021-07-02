import {
  catchAndDisplayFieldError,
  ExtendedButton,
  FormikAutocomplete,
  FormikTextField
} from "@matchii-dev/react-component-library";
import Grid from "@material-ui/core/Grid";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { Formik } from "formik";
import React from "react";
import * as yup from "yup";
import { useIndustriesQuery, useSignUpApplicantMutation } from "../../generated/graphqlHooks";
import { ErrorCode, Industry } from "../../generated/graphqlTypes";
import { login, logSignUp } from "../../services/authService";
import { yupPassword } from "../../utils/validate";
import EPForm from "../EPForm";
import OAuthOptions from "./OAuthOptions";

const ApplicantSignupForm = () => {
  const classes = useStyles();

  const { data: industriesData, loading: loadingIndustries } = useIndustriesQuery();
  const [signUpApplicant, { loading }] = useSignUpApplicantMutation();

  return (
    <Formik
      initialValues={{
        firstName: "",
        lastName: "",
        industry: null as Industry,
        email: "",
        password: ""
      }}
      validationSchema={yup.object().shape({
        email: yup.string().email("Please provide a valid email"),
        password: yupPassword
      })}
      onSubmit={async ({ email, password, firstName, lastName, industry }, formikHelpers) => {
        const signUpPromise = signUpApplicant({
          variables: {
            signUpInput: {
              firstName,
              lastName,
              industry: industry._id,
              email,
              password
            }
          }
        });
        await catchAndDisplayFieldError(signUpPromise, formikHelpers, "email", ErrorCode.CONFLICT);
        logSignUp();
        await login(email, password);
      }}
    >
      <EPForm className={classes.form}>
        <OAuthOptions />
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <FormikTextField
              autoComplete="given-name"
              name="firstName"
              required
              fullWidth
              autoFocus
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormikTextField required fullWidth name="lastName" autoComplete="family-name" />
          </Grid>
          <Grid item xs={12}>
            <FormikAutocomplete
              required
              fullWidth
              name="industry"
              loading={loadingIndustries}
              options={industriesData?.industries || []}
              getOptionLabel={(industry) => industry.name}
            />
          </Grid>
          <Grid item xs={12}>
            <FormikTextField
              required
              fullWidth
              label="Email Address"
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
      </EPForm>
    </Formik>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  form: {
    width: "100%"
  },
  submit: {
    margin: theme.spacing(3, 0, 2)
  }
}));

export default ApplicantSignupForm;
