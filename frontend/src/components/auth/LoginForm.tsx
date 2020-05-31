import React, { useState } from "react";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
import EmailPasswordForm from "./EmailPasswordForm";
import { login } from "../../services/authService";
import LoadingButton from "../LoadingButton";
import { useNoAuth } from "../../hooks/authHooks";
import { alertAction, alertSuccess } from "../../services/notificationService";

type LoginFormProps = {
  redirectPath?: string;
};

const LoginForm: React.FC<LoginFormProps> = ({ redirectPath }) => {
  const classes = useStyles();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorEmail, setErrorEmail] = useState(false);
  const [errorPassword, setErrorPassword] = useState(false);
  const [errorEmailText, setErrorEmailText] = useState(null);
  const [errorPasswordText, setErrorPasswordText] = useState(null);
  const [loading, setLoading] = useState(false);
  useNoAuth(redirectPath);

  const onSubmit = async e => {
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
    <form className={classes.form} onSubmit={onSubmit}>
      <Grid container spacing={2}>
        <EmailPasswordForm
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
      <LoadingButton
        loaderSize={25}
        type="submit"
        fullWidth
        variant="contained"
        color="primary"
        className={classes.submit}
        loading={loading}
      >
        Log In
      </LoadingButton>
    </form>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  form: {
    width: "100%",
    marginTop: theme.spacing(3)
  },
  submit: {
    margin: theme.spacing(3, 0, 2)
  }
}));

export default LoginForm;
