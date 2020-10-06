import React from "react";
import { graphql, Link, useStaticQuery } from "gatsby";
import { makeStyles, Theme } from "@material-ui/core/styles";
import PublicLayout from "../layout/PublicLayout";

const IMAGE_QUERY = graphql`
  query {
    headerImage: file(relativePath: { eq: "ourStory.png" }) {
      ...fluidImage
    }
  }
`;

const OurStory = () => {
  const classes = useStyles();
  const imagesQueryResult = useStaticQuery(IMAGE_QUERY);
  const headerImage = imagesQueryResult.headerImage.childImageSharp.fluid;

  return <PublicLayout headerImage={headerImage}>wa</PublicLayout>;
};

const noBackgroundWrapper = {
  minHeight: 500,
  padding: "32px 0",
  display: "flex",
  flexDirection: "column" as const,
  justifyContent: "center"
};

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: "flex",
    flexFlow: "column",
    position: "fixed",
    width: "100%",
    height: "100%"
  }
}));

export default OurStory;
