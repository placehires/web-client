import { useLocation } from "@reach/router";
import { graphql, useStaticQuery } from "gatsby";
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
  const { redirectPath } = (useLocation().state as any) || {};

  const fluidImage = useStaticQuery(IMAGE_QUERY).file.childImageSharp.fluid;

  return <ChooseAccount fluidImage={fluidImage} seoTitle="Login" redirectLink={redirectPath} />;
};

export default Login;
