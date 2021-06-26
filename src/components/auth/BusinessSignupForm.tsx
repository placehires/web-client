import { ExtendedButton } from "@matchii-dev/react-component-library";
import { Box, Checkbox, Grid, TextField, Typography } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import React, { useState } from "react";
import { COMPANY_SIZE_OPTIONS, StatusCode } from "../../constants/general";
import { useSignUpRecruiterMutation } from "../../generated/graphqlHooks";
import { useEmailPasswordAutofillRef } from "../../hooks/authHooks";
import { login, logSignUp } from "../../services/authService";
import { isValidEmail, isValidPassword } from "../../utils/validate";
import EmailPasswordForm from "./EmailPasswordForm";

const BusinessSignupForm = () => {
  const classes = useStyles();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [companySize, setCompanySize] = useState<string | number>("");
  const [errorEmail, setErrorEmail] = useState(false);
  const [errorPassword, setErrorPassword] = useState(false);
  const [errorEmailText, setErrorEmailText] = useState(null);
  const formRef = useEmailPasswordAutofillRef(setEmail, setPassword);
  const [loading, setLoading] = useState(false);

  const [signUpRecruiter] = useSignUpRecruiterMutation();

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
        await signUpRecruiter({
          variables: {
            userInput: {
              email,
              password,
              firstName,
              lastName
            },
            companyInput: {
              name: companyName,
              size: companySize as number
            }
          }
        });
        logSignUp();
        await login(email, password);
      }
    } catch ({ response }) {
      if (response?.status == StatusCode.CONFLICT) {
        setErrorEmailText("Email is already in use by another account");
        setErrorEmail(true);
      }
    }
    setLoading(false);
  };

  return (
    <form ref={formRef} className={classes.form} onSubmit={handleSubmit}>
      <Grid container spacing={2}>
        <EmailPasswordForm
          newPassword
          business
          email={email}
          password={password}
          setEmail={setEmail}
          setPassword={setPassword}
          errorEmail={errorEmail}
          errorPassword={errorPassword}
          errorEmailText={errorEmailText}
        />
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
        <Grid item xs={12} sm={6}>
          <TextField
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            name="companyName"
            variant="outlined"
            required
            fullWidth
            label="Company Name"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            value={companySize}
            onChange={(e) => setCompanySize(e.target.value)}
            select
            required
            fullWidth
            name="companySize"
            label="Company Size"
            SelectProps={{
              native: true
            }}
            variant="outlined"
          >
            {COMPANY_SIZE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </TextField>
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
      <Box display="flex" alignItems="center">
        <Checkbox />
        <Typography>&nbsp;I agree with terms and conditions.</Typography>
      </Box>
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

export default BusinessSignupForm;
