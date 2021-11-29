import { makeStyles } from "@matchii-dev/react-component-library";
import { Typography } from "@mui/material";
import { RouteComponentProps } from "@reach/router";
import { graphql, useStaticQuery } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";
import React from "react";
import Helmet from "react-helmet";

const IMAGE_QUERY = graphql`
  query {
    file(relativePath: { eq: "notFound.png" }) {
      ...fluidImage
    }
  }
`;

const NotFoundComponent: React.FC<RouteComponentProps> = () => {
  const { classes } = useStyles();
  const fluidImage = useStaticQuery(IMAGE_QUERY).file.childImageSharp.gatsbyImageData;

  return (
    <>
      <Helmet>
        <style>{`body { overflow-y: hidden; }`}</style>
      </Helmet>
      <div className={classes.wrapper}>
        <Typography variant="h1" className={classes.title}>
          Page not found
        </Typography>
        <Typography align="center">
          Oops! Something went wrong. <br /> Looks like the link is broken or the page has been
          removed.
        </Typography>
        <div className={classes.img}>
          <GatsbyImage image={fluidImage} loading="eager" alt="Not Found" />
        </div>
      </div>
    </>
  );
};

const useStyles = makeStyles()((theme) => ({
  wrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginTop: theme.spacing(4)
  },
  title: {
    fontWeight: 700
  },
  img: {
    width: 500
  }
}));

export default NotFoundComponent;
