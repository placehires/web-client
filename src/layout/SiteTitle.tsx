import { makeStyles } from "@material-ui/core/styles";
import { graphql, Link as GLink, useStaticQuery } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";
import React from "react";
import { PRIVATE_HOME } from "../constants/general";
import theme from "../gatsby-theme-material-ui-top-layout/theme";

const LOGO_QUERY = graphql`
  {
    logoWhite: file(relativePath: { eq: "logoFillWhite.png" }) {
      childImageSharp {
        gatsbyImageData(width: 35, height: 40, quality: 100, layout: FIXED, placeholder: BLURRED)
      }
    }
    logoPurple: file(relativePath: { eq: "logoFillPurple.png" }) {
      childImageSharp {
        gatsbyImageData(width: 35, height: 40, quality: 100, layout: FIXED, placeholder: BLURRED)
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
  const logoWhite = queryResult.logoWhite.childImageSharp.gatsbyImageData;
  const logoPurple = queryResult.logoPurple.childImageSharp.gatsbyImageData;
  if (signedIn) purple = false;

  return (
    <div className={classes.wrapper}>
      <GLink
        to={signedIn ? PRIVATE_HOME : "/"}
        className={classes.title}
        aria-label="Matchii Home Link"
      >
        <GatsbyImage image={purple ? logoPurple : logoWhite} loading="eager" alt="" />
      </GLink>
    </div>
  );
};

const useStyles = makeStyles(() => ({
  wrapper: {
    display: "flex",
    alignItems: "center"
  },
  title: {
    textDecoration: "none",
    marginTop: -6,
    [theme.breakpoints.up("md")]: {
      marginTop: -10
    }
  }
}));

export default SiteTitle;
