import { isApolloErrorWithOneOfCodes } from "@matchii-dev/react-component-library";
import Grid from "@material-ui/core/Grid";
import { makeStyles, Theme } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import React, { useState } from "react";
import { useSignUpApplicantMutation } from "../../generated/graphqlHooks";
import { ErrorCode } from "../../generated/graphqlTypes";
import { useEmailPasswordAutofillRef } from "../../hooks/authHooks";
import { login, logSignUp } from "../../services/authService";
import { isValidEmail, isValidPassword } from "../../utils/validate";
import ExtendedButton from "../ExtendedButton";
import EmailPasswordForm from "./EmailPasswordForm";
import OAuthOptions from "./OAuthOptions";

const ApplicantSignupForm = () => {
  const classes = useStyles();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorEmail, setErrorEmail] = useState(false);
  const [errorPassword, setErrorPassword] = useState(false);
  const [errorEmailText, setErrorEmailText] = useState(null);
  const [loading, setLoading] = useState(false);
  const formRef = useEmailPasswordAutofillRef(setEmail, setPassword);

  const [signUpApplicant] = useSignUpApplicantMutation();

  const validateInput = () => {
    let result = true;
    if (!isValidEmail(email)) {
      setErrorEmailText(null);
      setErrorEmail(true);
      result = false;
    } else setErrorEmail(false);
    if (!isValidPassword(password)) {
      setErrorPassword(true);
      result = false;
    } else setErrorPassword(false);
    return result;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (validateInput()) {
        await signUpApplicant({
          variables: {
            signUpInput: {
              email,
              password,
              firstName,
              lastName
            }
          }
        });
        logSignUp();
        await login(email, password);
      }
    } catch (err) {
      if (isApolloErrorWithOneOfCodes(err, ErrorCode.CONFLICT)) {
        setErrorEmailText("Email is already in use by another account");
        setErrorEmail(true);
      }
    }
    setLoading(false);
  };

  return (
    <form ref={formRef} className={classes.form} onSubmit={handleSubmit}>
      <OAuthOptions />
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <TextField
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            autoComplete="given-name"
            name="firstName"
            variant="outlined"
            required
            fullWidth
            label="First Name"
            autoFocus
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            variant="outlined"
            required
            fullWidth
            label="Last Name"
            name="lastName"
            autoComplete="family-name"
          />
        </Grid>
        <EmailPasswordForm
          newPassword
          email={email}
          password={password}
          setEmail={setEmail}
          setPassword={setPassword}
          errorEmail={errorEmail}
          errorPassword={errorPassword}
          errorEmailText={errorEmailText}
        />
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
    </form>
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
