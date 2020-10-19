import { Avatar, Tab, Tabs, Typography } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import LockOutlinedIcon from "@material-ui/icons/LockOutlined";
import { graphql, navigate, useStaticQuery } from "gatsby";
import React, { useEffect } from "react";

import ApplicantSignupForm from "../../components/auth/ApplicantSignupForm";
import BusinessSignupForm from "../../components/auth/BusinessSignupForm";
import TabPanel from "../../components/TabPanel";
import { useNoAuth } from "../../hooks/authHooks";
import AuthLayout from "../../layout/AuthLayout";
import { auth } from "../../services/firebaseService";

const IMAGE_QUERY = graphql`
  query {
    file(relativePath: { eq: "signup.jpg" }) {
      ...fluidImage
    }
  }
`;

type SignUpPageProps = {
  business?: boolean;
};

const SignupPage: React.FC<SignUpPageProps> = ({ business }) => {
  const classes = useStyles({ business });
  const fluidImage = useStaticQuery(IMAGE_QUERY).file.childImageSharp.fluid;
  const seoTitle = "Sign Up as " + (business ? "Business" : "Applicant");
  useNoAuth();

  return (
    <AuthLayout fluidImage={fluidImage} seoTitle={seoTitle}>
      <Avatar className={classes.avatar}>
        <LockOutlinedIcon />
      </Avatar>
      <Typography variant="h4" className={classes.title}>
        Sign up to Matchii
      </Typography>
      {business ? <BusinessSignupForm /> : <ApplicantSignupForm />}
    </AuthLayout>
  );
};

const useStyles = makeStyles<Theme, SignUpPageProps>((theme: Theme) => ({
  title: (props) => ({
    marginBottom: theme.spacing(props.business ? 3 : 2)
  }),
  avatar: {
    margin: theme.spacing(1),
    backgroundColor: theme.palette.secondary.main
  }
}));

export default SignupPage;
