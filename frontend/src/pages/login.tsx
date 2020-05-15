import React, { useEffect } from "react";
import Helmet from "react-helmet";
import LockOutlinedIcon from "@material-ui/icons/LockOutlined";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { navigate, Link as GLink } from "gatsby";
import { Container, Typography, Avatar, Grid, Link } from "@material-ui/core";
import LoginForm from "../../components/auth/LoginForm";
import { auth } from "../../services/firebaseService";

const PersonalAuth = () => {
  const classes = useStyles();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(user => {
      if (user) navigate(`/app/${user.uid}`);
    });
    return () => unsubscribe();
  }, []);

  return (
    <React.Fragment>
      <Helmet>
        <style>{"body { background-color: #e1e5ea; }"}</style>
      </Helmet>
      <Container component="main" className={classes.container} maxWidth="xs">
        <div className={classes.paper}>
          <Avatar className={classes.avatar}>
            <LockOutlinedIcon />
          </Avatar>
          <Typography component="h1" variant="h5">
            Sign in
          </Typography>
          <LoginForm />
          <Grid container>
            <Grid item xs>
              <Link component={GLink} to="/auth/forgot-password" variant="body2">
                Forgot password?
              </Link>
            </Grid>
            <Grid item>
              <Link component={GLink} to="/signup" variant="body2">
                Don't have an account? Sign Up
              </Link>
            </Grid>
          </Grid>
        </div>
      </Container>
    </React.Fragment>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  container: {
    marginTop: theme.spacing(14),
    backgroundColor: "#fff",
    paddingTop: theme.spacing(3),
    paddingBottom: theme.spacing(3)
  },
  paper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  },
  avatar: {
    margin: theme.spacing(1),
    backgroundColor: theme.palette.secondary.main
  },
  tabBar: {
    width: "100%"
  },
  tab: {
    fontSize: "1.125rem"
  }
}));

export default PersonalAuth;
