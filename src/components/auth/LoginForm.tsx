import { ExtendedButton } from "@matchii-dev/react-component-library";
import Grid from "@material-ui/core/Grid";
import { makeStyles, Theme } from "@material-ui/core/styles";
import React, { useState } from "react";
import { useEmailPasswordAutofillRef } from "../../hooks/authHooks";
import { login } from "../../services/authService";
import EmailPasswordForm from "./EmailPasswordForm";

type LoginFormProps = {
  business?: boolean;
};

const LoginForm: React.FC<LoginFormProps> = ({ business }) => {
  const classes = useStyles();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorEmail, setErrorEmail] = useState(false);
  const [errorPassword, setErrorPassword] = useState(false);
  const [errorEmailText, setErrorEmailText] = useState(null);
  const [errorPasswordText, setErrorPasswordText] = useState(null);
  const [loading, setLoading] = useState(false);
  const formRef = useEmailPasswordAutofillRef(setEmail, setPassword);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    setLoading(true);
    e.preventDefault();
    try {
      await login(email, password);
    } catch ({ code, message }) {
      if (
        code == "auth/invalid-email" ||
        code == "auth/user-not-found" ||
        code == "auth/user-disabled"
      ) {
        setErrorPassword(false);
        setErrorEmail(true);
        setErrorEmailText("Email does not exist");
      } else if (code == "auth/wrong-password") {
        setErrorEmail(false);
        setErrorPassword(true);
        setErrorPasswordText("Incorrect password");
      }
    }
    setLoading(false);
  };

  return (
    <form ref={formRef} className={classes.form} onSubmit={onSubmit}>
      <Grid container spacing={2}>
        <EmailPasswordForm
          business={business}
          email={email}
          password={password}
          setEmail={setEmail}
          setPassword={setPassword}
          errorEmail={errorEmail}
          errorPassword={errorPassword}
          errorEmailText={errorEmailText}
          errorPasswordText={errorPasswordText}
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
        Log In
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

export default LoginForm;
