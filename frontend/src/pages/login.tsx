import React from "react";
import Layout from "../layout/Layout";
import SEO from "../layout/SEO";
import Typography from "@material-ui/core/Typography";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
import ToAuth from "../components/auth/ToAuth";

const LoginPage = () => {
  const classes = useStyles();

  return (
    <Layout>
      <SEO title="Login" />
      <Grid container>
        <Typography component="h1" variant="h3">
          Login
        </Typography>
      </Grid>
      <Grid container className={classes.root}>
        <ToAuth
          login
          to="/auth/business"
          title="For Recruiters"
          description="Find top applicants that match your style"
          buttonText="Login"
        />
        <ToAuth
          login
          to="/auth/personal"
          title="For Applicants"
          description="Apply to all companies simultaneously"
          buttonText="Login"
        />
      </Grid>
    </Layout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    marginTop: theme.spacing(10)
  }
}));

export default LoginPage;
