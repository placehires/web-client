import { graphql, useStaticQuery } from "gatsby";
import React from "react";

import video from "../assets/demo.mp4";
import ContactUsSection from "../components/public/ContactUsSection";
import InfoWithVideo from "../components/public/InfoWithVideo";
import RecoveryPlansLink from "../components/public/RecoveryPlansLink";
import { useVideoAnalytics } from "../hooks/analyticsHooks";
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
        subHeader="MODERN DAY RECRUITMENT SIMPLIFIED"
        header="TIME SAVING AND COST EFFECTIVE SOLUTION"
        content={
          <>
            Never worry about finding the perfect candidate that fits anymore. With the Matchii
            Experience, recruitment no longer feels like a cost and time consuming procedure. Gone
            are the days of waiting and interviewing individual candidates to see a match in skills
            and expectations.
            <br />
            <br />
            Our matching system helps you find the best talents according to your needs and goals at
            the latest possible rate. While we only offer junior talents, we will continue to
            diversify into more roles in the near future. All of this, starts with your support.
            <br />
            <br />
            Want to know how it works? Watch a sneak peek of the Matchii Experience below!
          </>
        }
        videos={[
          { label: VIDEO1_TITLE, src: video, eventProps: videoEventProps1 },
          { label: VIDEO2_TITLE, src: video, eventProps: videoEventProps2 }
        ]}
      />
      <RecoveryPlansLink
        subtitle="TAKE THE FIRST STEP WITH MATCHII"
        title="To keep doing what you love"
        minHeight={400}
      />
      {/*<ContactUsSection userType="recruiter" minHeight={325} />*/}
    </PublicLayout>
  );
};

export default ForRestaurants;
