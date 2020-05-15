import React, { useEffect } from "react";
import Avatar from "@material-ui/core/Avatar";
import LockOutlinedIcon from "@material-ui/icons/LockOutlined";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "../../components/TabPanel";
import LoginForm from "../../components/auth/LoginForm";
import Paper from "@material-ui/core/Paper";
import Grid from "@material-ui/core/Grid";
import Container from "@material-ui/core/Container";
import BusinessSignupForm from "../../components/auth/BusinessSignupForm";
import ApplicantSignupForm from "../../components/auth/ApplicantSignupForm";
import { BUSINESS_LOGIN_IMAGE } from "../../utils/constants";
import { auth } from "../../services/firebaseService";
import { navigate } from "gatsby";

const BusinessAuth = ({ location }: any) => {
  const classes = useStyles();
  const personal = location.state ? location.state.business : false;
  const [tab, setTab] = React.useState(personal ? 1 : 0);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(user => {
      if (user) navigate(`/app/${user.uid}`);
    });
    return () => unsubscribe();
  }, []);

  return (
    <React.Fragment>
      <Grid container component="main" className={classes.root}>
        <Grid item xs={false} sm={4} md={7} className={classes.image} />
        <Grid item xs={12} sm={8} md={5} component={Paper} elevation={6} square>
          <Container className={classes.paper} maxWidth="xs">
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
              <Tab className={classes.tab} label="Business" />
              <Tab className={classes.tab} label="Personal" />
            </Tabs>
            <TabPanel value={tab} index={0}>
              <BusinessSignupForm />
            </TabPanel>
            <TabPanel value={tab} index={1}>
              <ApplicantSignupForm />
            </TabPanel>
          </Container>
        </Grid>
      </Grid>
    </React.Fragment>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    height: "100vh"
  },
  image: {
    backgroundImage: `url(${BUSINESS_LOGIN_IMAGE})`,
    backgroundRepeat: "no-repeat",
    backgroundColor:
      theme.palette.type === "dark"
        ? theme.palette.grey[900]
        : theme.palette.grey[50],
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

export default BusinessAuth;
