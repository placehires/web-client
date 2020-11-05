import { Avatar, Box, Button, Typography } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import LockOutlinedIcon from "@material-ui/icons/LockOutlined";
import { Link as GLink, graphql, useStaticQuery } from "gatsby";
import React from "react";

import ChooseAccount from "../../components/auth/ChooseAccount";

const IMAGE_QUERY = graphql`
  query {
    file(relativePath: { eq: "present.jpg" }) {
      ...fluidImage
    }
  }
`;

const Login = () => {
  const fluidImage = useStaticQuery(IMAGE_QUERY).file.childImageSharp.fluid;

  return <ChooseAccount fluidImage={fluidImage} seoTitle="Login" />;
};

export default Login;
