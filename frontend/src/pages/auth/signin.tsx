import React, { useEffect } from "react";
import { navigate } from "gatsby";
import Avatar from "@material-ui/core/Avatar";
import LockOutlinedIcon from "@material-ui/icons/LockOutlined";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import Paper from "@material-ui/core/Paper";
import Grid from "@material-ui/core/Grid";
import Container from "@material-ui/core/Container";
import TabPanel from "../../components/TabPanel";
import BusinessSignupForm from "../../components/auth/BusinessSignupForm";
import ApplicantSignupForm from "../../components/auth/ApplicantSignupForm";
import { BUSINESS_LOGIN_IMAGE } from "../../utils/constants";
import { auth } from "../../services/firebaseService";
import Typography from "@material-ui/core/Typography";
import LoginForm from "../../components/auth/LoginForm"
import OAuthOptions from "../../components/auth/OAuthOptions";
import { Button } from '@material-ui/core';
import SIGNINPIC from '../../images/signin.jpg'




const SigninAuth = ({ location }: any) => {
  const classes = useStyles();
  const personal = location.state ? location.state.personal : false;
  const [tab, setTab] = React.useState(personal ? 1 : 0);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) navigate(`/app/${user.uid}`);
    });
    return () => unsubscribe();
  }, []);

  return (
    <Grid container component="main" className={classes.root}>
      <Grid item xs={false} sm={4} md={7} className={classes.image} />
      <Grid item xs={12} sm={8} md={5} component={Paper} elevation={6} square>
        <Container className={classes.paper} maxWidth="xs">
          <Avatar className={classes.avatar}>
            <LockOutlinedIcon />
          </Avatar>
          <Typography className={classes.header}>Sign in to Matchii </Typography>
          <OAuthOptions/>
          <LoginForm redirectPath={location.state?.redirectPath}/>
          <Button color="primary" href="./forgot-password">Forgot password?</Button>
          <div>
            <Typography style={{display: 'inline-block'}}> Don't have an account yet?</Typography>
            <Button href="./signup" color="primary">Sign up</Button>
          </div>
        </Container>
      </Grid>
    </Grid>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  header: {
        fontFamily: "arial",
        fontWeight: "bolder",
        fontSize: theme.spacing(4)
      },
  root: {
    height: "100vh"
  },
  image: {
    backgroundImage: `url(${SIGNINPIC})`,
    backgroundRepeat: "no-repeat",
    backgroundColor:
      theme.palette.type === "dark" ? theme.palette.grey[900] : theme.palette.grey[50],
    backgroundSize: "cover",
    backgroundPosition: "center"
  },
  paper: {
    marginTop: theme.spacing(8),
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  },
  avatar: {
    margin: theme.spacing(1),
    backgroundColor: theme.palette.secondary.main
  },
  form: {
    width: "100%",
    marginTop: theme.spacing(1)
  },
  submit: {
    margin: theme.spacing(3, 0, 2)
  },
  tabBar: {
    width: "100%"
  },
  tab: {
    fontSize: "1.125rem"
  }
}));

export default SigninAuth;
