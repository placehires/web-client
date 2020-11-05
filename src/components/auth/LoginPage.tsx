import { Avatar, Box, Button, Typography } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import LockOutlinedIcon from "@material-ui/icons/LockOutlined";
import { useLocation } from "@reach/router";
import { Link as GLink, graphql, useStaticQuery } from "gatsby";
import React from "react";

import ChooseAccount from "../../components/auth/ChooseAccount";
import LoginForm from "../../components/auth/LoginForm";
import OAuthOptions from "../../components/auth/OAuthOptions";
import { useNoAuth } from "../../hooks/authHooks";
import AuthLayout from "../../layout/AuthLayout";

const IMAGE_QUERY = graphql`
  query {
    file(relativePath: { eq: "signin.jpg" }) {
      ...fluidImage
    }
  }
`;

type LoginPageProps = {
  business?: boolean;
};

const LoginPage: React.FC<LoginPageProps> = ({ business }) => {
  const classes = useStyles({ business });
  const fluidImage = useStaticQuery(IMAGE_QUERY).file.childImageSharp.fluid;
  const seoTitle = "Login as " + (business ? "Business" : "Applicant");
  useNoAuth();

  return (
    <AuthLayout fluidImage={fluidImage} seoTitle={seoTitle}>
      <Avatar className={classes.avatar}>
        <LockOutlinedIcon />
      </Avatar>
      <Typography variant="h4" className={classes.title}>
        Sign in to Matchii
      </Typography>
      {!business && <OAuthOptions />}
      <LoginForm business={business} />
      <Button
        color="primary"
        component={GLink}
        to="/login/forgot-password"
        className={classes.link}
      >
        Forgot password?
      </Button>
      <Box display="flex" alignItems="center">
        <Typography display="inline">
          Don't have an account yet?&nbsp;
          <GLink
            to={`/signup/${business ? "business" : "applicant"}`}
            color="primary"
            className={classes.link}
          >
            Sign Up
          </GLink>
        </Typography>
      </Box>
    </AuthLayout>
  );
};

const useStyles = makeStyles<Theme, LoginPageProps>((theme: Theme) => ({
  title: (props) => ({
    marginBottom: theme.spacing(props.business ? 3 : 2)
  }),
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

export default LoginPage;
