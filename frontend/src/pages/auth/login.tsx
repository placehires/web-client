import React from "react";
import Avatar from "@material-ui/core/Avatar";
import LockOutlinedIcon from "@material-ui/icons/LockOutlined";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Paper from "@material-ui/core/Paper";
import Grid from "@material-ui/core/Grid";
import Container from "@material-ui/core/Container";
import Typography from "@material-ui/core/Typography";
import LoginForm from "../../components/auth/LoginForm";
import OAuthOptions from "../../components/auth/OAuthOptions";
import { Button, Box } from "@material-ui/core";
import signInImage from "../../images/signin.jpg";
import { Link as GLink } from "gatsby";
import Header from "../../layout/Header";

const LoginAuth: React.FC<any> = ({ location }) => {
  const classes = useStyles();

  return (
    <div className={classes.outer}>
      <Header />
      <Grid container component="main" className={classes.root}>
        <Grid item sm={4} md={7} className={classes.image} />
        <Grid item xs={12} sm={8} md={5} component={Paper} elevation={6} square>
          <Container className={classes.paper} maxWidth="xs">
            <Avatar className={classes.avatar}>
              <LockOutlinedIcon />
            </Avatar>
            <Typography variant="h4">Sign in to Matchii </Typography>
            <OAuthOptions />
            <LoginForm redirectPath={location.state?.redirectPath} />
            <Button
              color="primary"
              component={GLink}
              to="/auth/forgot-password"
              className={classes.link}
            >
              Forgot password?
            </Button>
            <Box display="flex" alignItems="center">
              <Typography display="inline">
                Don't have an account yet?&nbsp;
                <GLink to="/auth/forgot-password" color="primary" className={classes.link}>
                  Sign Up
                </GLink>
              </Typography>
            </Box>
          </Container>
        </Grid>
      </Grid>
    </div>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  outer: {
    display: "flex",
    flexFlow: "column",
    height: "100vh"
  },
  root: {
    flexGrow: 1
  },
  image: {
    backgroundImage: `url(${signInImage})`,
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    backgroundPosition: "center"
  },
  paper: {
    marginTop: theme.spacing(6),
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  },
  avatar: {
    margin: theme.spacing(1),
    backgroundColor: theme.palette.secondary.main
  },
  link: {
    textDecoration: "none",
    fontSize: theme.typography.body1.fontSize,
    textTransform: "none",
    fontWeight: 500
  }
}));

export default LoginAuth;
