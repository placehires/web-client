import { Avatar, Tab, Tabs } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import LockOutlinedIcon from "@material-ui/icons/LockOutlined";
import { graphql, navigate, useStaticQuery } from "gatsby";
import React, { useEffect } from "react";

import ApplicantSignupForm from "../../components/auth/ApplicantSignupForm";
import BusinessSignupForm from "../../components/auth/BusinessSignupForm";
import TabPanel from "../../components/TabPanel";
import AuthLayout from "../../layout/AuthLayout";
import { auth } from "../../services/firebaseService";

const IMAGE_QUERY = graphql`
  query {
    file(relativePath: { eq: "signup.jpg" }) {
      ...fluidImage
    }
  }
`;

const SignUpAuth = ({ location }: any) => {
  const classes = useStyles();
  const fluidImage = useStaticQuery(IMAGE_QUERY).file.childImageSharp.fluid;
  const personal = location.state ? location.state.personal : false;
  const [tab, setTab] = React.useState(personal ? 1 : 0);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) navigate(`/app/${user.uid}`);
    });
    return () => unsubscribe();
  }, []);

  return (
    <AuthLayout fluidImage={fluidImage}>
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
