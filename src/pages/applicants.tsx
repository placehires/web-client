import React from "react";
import { graphql, useStaticQuery } from "gatsby";
import { makeStyles, Theme } from "@material-ui/core/styles";
import PublicLayout from "../layout/PublicLayout";

const IMAGE_QUERY = graphql`
  query {
    headerImage: file(relativePath: { eq: "forApplicants.png" }) {
      ...fluidImage
    }
  }
`;

const ForApplicants = () => {
  const classes = useStyles();
  const imagesQueryResult = useStaticQuery(IMAGE_QUERY);
  const headerImage = imagesQueryResult.headerImage.childImageSharp.fluid;

  return (
    <PublicLayout headerImage={headerImage} headerPageTitle="For Applicants">
      wa
    </PublicLayout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({}));

export default ForApplicants;
