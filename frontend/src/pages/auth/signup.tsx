import React, { useEffect } from "react";
import { navigate } from "gatsby";
import { Avatar, Tabs, Tab } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import LockOutlinedIcon from "@material-ui/icons/LockOutlined";
import TabPanel from "../../components/TabPanel";
import BusinessSignupForm from "../../components/auth/BusinessSignupForm";
import ApplicantSignupForm from "../../components/auth/ApplicantSignupForm";
import AuthLayout from "../../layout/AuthLayout";
import signUpImg from "../../images/public/signup.jpg";
import { auth } from "../../services/firebaseService";

const SignUpAuth = ({ location }: any) => {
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
    <AuthLayout imageSrc={signUpImg}>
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
    </AuthLayout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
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

export default SignUpAuth;
