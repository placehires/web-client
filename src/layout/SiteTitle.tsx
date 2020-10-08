import React from "react";
import Img from "gatsby-image";
import { graphql, Link as GLink, useStaticQuery } from "gatsby";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { Typography } from "@material-ui/core";
import { PRIVATE_HOME } from "../utils/constants";

const LOGO_QUERY = graphql`
  query {
    file(relativePath: { eq: "logo.png" }) {
      childImageSharp {
        fixed(width: 35, height: 40) {
          ...GatsbyImageSharpFixed
        }
      }
    }
    site {
      siteMetadata {
        title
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
  const siteTitle = queryResult.site.siteMetadata.title;

  return (
    <GLink to={signedIn ? PRIVATE_HOME : "/"} className={classes.title}>
      <Img fixed={logoFixed} alt={siteTitle} loading="eager" />
    </GLink>
    // <Typography
    //   variant="h6"
    //   className={classes.title}
    //   component={GLink}
    //   to={signedIn ? PRIVATE_HOME : "/"}
    //   color="inherit"
    //   noWrap
    // >
    //   {siteTitle}
    // </Typography>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  title: {
    fontSize: "1 rem",
    textDecoration: "none",
    marginTop: -10
  }
}));
export default SiteTitle;
