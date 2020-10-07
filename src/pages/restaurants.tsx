import React from "react";
import { graphql, useStaticQuery } from "gatsby";
import { makeStyles, Theme } from "@material-ui/core/styles";
import PublicLayout from "../layout/PublicLayout";

const IMAGE_QUERY = graphql`
  query {
    headerImage: file(relativePath: { eq: "forRestaurants.png" }) {
      ...fluidImage
    }
  }
`;

const ForRestaraunts = () => {
  const classes = useStyles();
  const imagesQueryResult = useStaticQuery(IMAGE_QUERY);
  const headerImage = imagesQueryResult.headerImage.childImageSharp.fluid;

  return (
    <PublicLayout headerImage={headerImage} headerPageTitle="For Restaurants">
      wa
    </PublicLayout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({}));

export default ForRestaraunts;
