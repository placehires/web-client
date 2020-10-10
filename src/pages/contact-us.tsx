import { Theme, makeStyles } from "@material-ui/core/styles";
import { graphql, useStaticQuery } from "gatsby";
import React from "react";

import PublicLayout from "../layout/PublicLayout";

const IMAGE_QUERY = graphql`
  query {
    headerImage: file(relativePath: { eq: "contactUs.png" }) {
      ...fluidImage
    }
  }
`;

const ContactUs = () => {
  const classes = useStyles();
  const imagesQueryResult = useStaticQuery(IMAGE_QUERY);
  const headerImage = imagesQueryResult.headerImage.childImageSharp.fluid;

  return (
    <PublicLayout headerImage={headerImage} headerPageTitle="Contact Us">
      wa
    </PublicLayout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({}));

export default ContactUs;
