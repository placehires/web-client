import { makeStyles } from "@material-ui/core/styles";
import { graphql, Link as GLink, useStaticQuery } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";
import React from "react";
import { PRIVATE_HOME } from "../constants/general";
import theme from "../gatsby-theme-material-ui-top-layout/theme";

const LOGO_QUERY = graphql`
  {
    logo: file(relativePath: { eq: "logoCircle.png" }) {
      childImageSharp {
        gatsbyImageData(width: 50, height: 50, quality: 100, layout: FIXED, placeholder: BLURRED)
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
  const logo = queryResult.logo.childImageSharp.gatsbyImageData;
  if (signedIn) purple = false;

  return (
    <div className={classes.wrapper}>
      <GLink
        to={signedIn ? PRIVATE_HOME : "/"}
        className={classes.title}
        aria-label="Matchii Home Link"
      >
        <GatsbyImage image={logo} loading="eager" alt="" />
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
  }
}));

export default SiteTitle;
