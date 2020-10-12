import { Typography } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import { graphql, useStaticQuery } from "gatsby";
import React from "react";

import ContactUsSection from "../components/public/ContactUsSection";
import InfoWithVideo from "../components/public/InfoWithVideo";
import video from "../images/demo.mp4";
import PublicLayout from "../layout/PublicLayout";
import { noBackgroundWrapper } from "../styles/variables";

const IMAGE_QUERY = graphql`
  query {
    headerImage: file(relativePath: { eq: "forRestaurants.png" }) {
      ...fluidImage
    }
  }
`;

const ForRestaurants = () => {
  const classes = useStyles();
  const imagesQueryResult = useStaticQuery(IMAGE_QUERY);
  const headerImage = imagesQueryResult.headerImage.childImageSharp.fluid;

  return (
    <PublicLayout headerImage={headerImage} headerPageTitle="For Restaurants">
      <InfoWithVideo
        subHeader="TIME SAVING. COST EFFECTIVE. SATISFACTION."
        header="A COST AND TIME EFFICIENT SOLUTION TO RECRUITMENT"
        content={
          <>
            Matchii is a selection tool that will bring the best young talent to your business at
            the fastest rate. We will minimize your costs and improve your efficiency thanks to our
            matching system that will help find the talent according to your needs and goals at the
            fastest rate. No more long waits to find talent for your business, Matchii is here to do
            it about a week. As mentioned during our initial version, we will focus in the junior
            talent* and as we grow we will address more roles and different seniority levels. <br />
            <br />
            If not convinced on joining Matchii yet, watch the following videos:
          </>
        }
        videos={[
          { label: "Recruiting Talent that fits", src: video },
          { label: "Fast Service", src: video }
        ]}
      />
      <ContactUsSection userType="recruiter" minHeight={325} />
    </PublicLayout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  bodyWrapper: {
    ...noBackgroundWrapper()
  }
}));

export default ForRestaurants;
