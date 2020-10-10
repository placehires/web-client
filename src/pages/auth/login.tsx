import { Avatar, Box, Button, Typography } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import LockOutlinedIcon from "@material-ui/icons/LockOutlined";
import { Link as GLink, graphql, useStaticQuery } from "gatsby";
import React from "react";

import LoginForm from "../../components/auth/LoginForm";
import OAuthOptions from "../../components/auth/OAuthOptions";
import AuthLayout from "../../layout/AuthLayout";

const IMAGE_QUERY = graphql`
  query {
    file(relativePath: { eq: "signin.jpg" }) {
      ...fluidImage
    }
  }
`;

const LoginAuth: React.FC<any> = ({ location }) => {
  const classes = useStyles();
  const fluidImage = useStaticQuery(IMAGE_QUERY).file.childImageSharp.fluid;

  return (
    <AuthLayout fluidImage={fluidImage}>
      <Avatar className={classes.avatar}>
        <LockOutlinedIcon />
      </Avatar>
      <Typography variant="h4">Sign in to Matchii </Typography>
      <OAuthOptions />
      <LoginForm redirectPath={location.state?.redirectPath} />
      <Button color="primary" component={GLink} to="/auth/forgot-password" className={classes.link}>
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
    </AuthLayout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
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
