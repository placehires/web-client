import { makeStyles } from "@material-ui/core/styles";
import { Link as GLink, graphql, useStaticQuery } from "gatsby";
import Img from "gatsby-image";
import React from "react";

import { PRIVATE_HOME } from "../constants/general";
import theme from "../gatsby-theme-material-ui-top-layout/theme";

const LOGO_QUERY = graphql`
  query {
    logoWhite: file(relativePath: { eq: "logoFillWhite.png" }) {
      childImageSharp {
        fixed(width: 35, height: 40, quality: 100) {
          ...GatsbyImageSharpFixed_withWebp
        }
      }
    }

    logoPurple: file(relativePath: { eq: "logoFillPurple.png" }) {
      childImageSharp {
        fixed(width: 35, height: 40, quality: 100) {
          ...GatsbyImageSharpFixed_withWebp
        }
      }
    }
  }
`;

type SiteTitleProps = {
  signedIn?: boolean;
  purple?: boolean;
};

const SiteTitle: React.FC<SiteTitleProps> = ({ signedIn = false, purple = false }) => {
  const classes = useStyles();
  const queryResult = useStaticQuery(LOGO_QUERY);
  const logoWhite = queryResult.logoWhite.childImageSharp.fixed;
  const logoPurple = queryResult.logoPurple.childImageSharp.fixed;
  if (signedIn) purple = false;

  return (
    <GLink
      to={signedIn ? PRIVATE_HOME : "/"}
      className={classes.title}
      aria-label="Matchii Home Link"
    >
      <Img fixed={purple ? logoPurple : logoWhite} loading="eager" fadeIn={false} alt="" />
    </GLink>
  );
};

const useStyles = makeStyles(() => ({
  title: {
    textDecoration: "none",
    marginTop: -6,
    [theme.breakpoints.up("md")]: {
      marginTop: -10
    }
  }
}));

export default SiteTitle;
