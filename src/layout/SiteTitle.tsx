import { makeStyles } from "@placehires/react-component-library";
import { graphql, Link as GLink, useStaticQuery } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import React from "react";
import { PRIVATE_HOME } from "../constants/general";

const logoQuery = graphql`
  query {
    logoPurple: file(relativePath: { eq: "logoPurple.png" }) {
      childImageSharp {
        gatsbyImageData(layout: FIXED, height: 25)
      }
    }

    logoWhite: file(relativePath: { eq: "logoWhite.png" }) {
      childImageSharp {
        gatsbyImageData(layout: FIXED, height: 25)
      }
    }
  }
`;

type SiteTitleProps = {
  signedIn?: boolean;
};

const SiteTitle: React.FC<SiteTitleProps> = ({ signedIn }) => {
  const { classes } = useStyles();
  const query = useStaticQuery(logoQuery);
  const publicImage = getImage(query.logoPurple);
  const privateImage = getImage(query.logoWhite);

  return (
    <div className={classes.wrapper}>
      <GLink
        to={signedIn ? PRIVATE_HOME : "/"}
        className={classes.title}
        aria-label="PlaceHires Home Link"
      >
        <GatsbyImage image={signedIn ? privateImage : publicImage} loading="eager" alt="" />
      </GLink>
    </div>
  );
};

const useStyles = makeStyles()(() => ({
  wrapper: {
    display: "flex",
    alignItems: "center",
    marginTop: -3
  },
  title: {
    textDecoration: "none"
  }
}));

export default SiteTitle;
