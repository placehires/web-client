import React from "react";
import { AppBar, Button, Theme, Typography } from "@material-ui/core";
import withAuthentication from "../hocs/withAuthentication";
import { makeStyles } from "@material-ui/core/styles";
import {sendEmailVerification} from "../services/authService";

type EmailVerificationBarProps = {
  user: any;
};

const EmailVerificationBar: React.FC<EmailVerificationBarProps> = ({
  user
}) => {
  const classes = useStyles();

  const handleResend = () => {
    sendEmailVerification().then(console.log)
  };

  return (
    user.emailVerified || (
      <AppBar position="static" className={classes.emailBar}>
        <Typography variant="subtitle1">
          Please verify your email address
        </Typography>
        <Button
          variant="contained"
          color="primary"
          className={classes.resendButton}
          onClick={handleResend}
        >
          Resend Email
        </Button>
      </AppBar>
    )
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  emailBar: {
    display: "flex",
    backgroundColor: "#000",
    flexFlow: "row nowrap",
    justifyContent: "center",
    alignItems: "center",
    padding: theme.spacing(1, 0)
  },
  resendButton: {
    margin: theme.spacing(0, 1),
    fontSize: "0.625rem"
  }
}));

export default withAuthentication(EmailVerificationBar);
