import React, { useEffect } from "react";
import Helmet from "react-helmet";
import Avatar from "@material-ui/core/Avatar";
import LockOutlinedIcon from "@material-ui/icons/LockOutlined";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Container from "@material-ui/core/Container";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "../../components/TabPanel";
import LoginForm from "../../components/auth/LoginForm";
import ApplicantSignupForm from "../../components/auth/ApplicantSignupForm";
import { auth } from "../../services/firebaseService";
import { navigate } from "gatsby";

const PersonalAuth = ({ location }: any) => {
  const login = location.state ? location.state.login : false;
  const [tab, setTab] = React.useState(login ? 1 : 0);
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
          <Tabs
            className={classes.tabBar}
            value={tab}
            onChange={(e, val) => setTab(val)}
            indicatorColor="primary"
            textColor="primary"
            variant="fullWidth"
            centered
          >
            <Tab className={classes.tab} label="Sign Up" />
            <Tab className={classes.tab} label="Login" />
          </Tabs>
          <TabPanel value={tab} index={0}>
            <ApplicantSignupForm />
          </TabPanel>
          <TabPanel value={tab} index={1}>
            <LoginForm />
          </TabPanel>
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
