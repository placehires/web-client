import { makeStyles } from "@material-ui/core/styles";
import { Link as GLink, graphql, useStaticQuery } from "gatsby";
import Img from "gatsby-image";
import React from "react";

import { PRIVATE_HOME } from "../utils/constants";

const LOGO_QUERY = graphql`
  query {
    file(relativePath: { eq: "logo.png" }) {
      childImageSharp {
        fixed(width: 35, height: 40, quality: 100) {
          ...GatsbyImageSharpFixed
        }
      }
    }
  }
`;

type SiteTitleProps = {
  signedIn?: boolean;
};

const SiteTitle: React.FC<SiteTitleProps> = ({ signedIn = false }) => {
  const classes = useStyles();
  const queryResult = useStaticQuery(LOGO_QUERY);
  const logoFixed = queryResult.file.childImageSharp.fixed;

  return (
    <GLink to={signedIn ? PRIVATE_HOME : "/"} className={classes.title}>
      <Img fixed={logoFixed} loading="eager" fadeIn={false} alt="" />
    </GLink>
  );
};

const useStyles = makeStyles(() => ({
  title: {
    textDecoration: "none",
    marginTop: -10
  }
}));

export default SiteTitle;
