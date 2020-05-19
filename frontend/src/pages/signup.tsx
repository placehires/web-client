import React from "react";

import Layout from "../layout/Layout";
import SEO from "../layout/SEO";
import Typography from "@material-ui/core/Typography";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
import ToAuth from "../components/auth/ToAuth";

const SignupPage = () => {
  const classes = useStyles();

  return (
    <Layout>
      <SEO title="Login" />
      <Grid container>
        <Typography component="h1" variant="h3">
          Sign Up
        </Typography>
      </Grid>
      <Grid container className={classes.root} spacing={5}>
        <ToAuth
          to="/auth/signup"
          title="For Recruiters"
          description="Find top applicants that match your style"
          buttonText="Sign Up"
        />
        <ToAuth
          to="/auth/signup"
          title="For Applicants"
          description="Apply to all companies simultaneously"
          buttonText="Sign Up"
          personal
        />
      </Grid>
    </Layout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    marginTop: theme.spacing(5)
  }
}));

export default SignupPage;
