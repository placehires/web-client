import { graphql, useStaticQuery } from "gatsby";
import React from "react";

import ContactUsSection from "../components/public/ContactUsSection";
import InfoWithVideo from "../components/public/InfoWithVideo";
import { useVideoAnalytics } from "../hooks/analyticsHooks";
import video from "../images/demo.mp4";
import PublicLayout from "../layout/PublicLayout";

const IMAGE_QUERY = graphql`
  query {
    headerImage: file(relativePath: { eq: "forRestaurants.png" }) {
      ...fluidImage
    }
  }
`;

const VIDEO1_TITLE = "Recruiting Talent that fits";
const VIDEO2_TITLE = "Fast Service";

const ForRestaurants = () => {
  const imagesQueryResult = useStaticQuery(IMAGE_QUERY);
  const headerImage = imagesQueryResult.headerImage.childImageSharp.fluid;
  const videoEventProps1 = useVideoAnalytics(VIDEO1_TITLE);
  const videoEventProps2 = useVideoAnalytics(VIDEO2_TITLE);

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
          { label: VIDEO1_TITLE, src: video, eventProps: videoEventProps1 },
          { label: VIDEO2_TITLE, src: video, eventProps: videoEventProps2 }
        ]}
      />
      <ContactUsSection userType="recruiter" minHeight={325} />
    </PublicLayout>
  );
};

export default ForRestaurants;
