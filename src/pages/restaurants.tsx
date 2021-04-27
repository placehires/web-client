import { graphql, useStaticQuery } from "gatsby";
import React from "react";
import demo from "../assets/videos/restaurantsDemo.mp4";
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

const ForRestaurants = () => {
  const imagesQueryResult = useStaticQuery(IMAGE_QUERY);
  const headerImage = imagesQueryResult.headerImage.childImageSharp.gatsbyImageData;
  const videoEventProps1 = useVideoAnalytics(VIDEO1_TITLE);

  return (
    <PublicLayout
      headerImage={headerImage}
      headerPageTitle="For Restaurants"
      seoTitle="High Quality, Low Cost Applicants"
    >
      <InfoWithVideo
        subHeader="MODERN DAY RECRUITMENT SIMPLIFIED"
        header="TIME SAVING AND COST EFFECTIVE SOLUTION"
        content={
          <>
            Never worry about finding the perfect candidate that fits anymore. With the Matchii
            Experience, recruitment no longer feels like a cost and time-consuming procedure. Gone
            are the days of waiting and filtering through individual candidates for the right fit in
            skills and expectations.
            <br />
            <br />
            Our matching system helps you find the best talents according to your needs and goals at
            the fastest possible rate. While we only offer junior talents, we will continue to
            diversify into more roles in the near future. All of this starts with your support.
            <br />
            <br />
            Want to know how it works? Watch a sneak peek of the Matchii Experience below!
          </>
        }
        videos={[{ label: VIDEO1_TITLE, src: demo, eventProps: videoEventProps1 }]}
      />
      <RecoveryPlansLink
        subtitle="TAKE THE FIRST STEP WITH MATCHII"
        title="To keep doing what you love"
        minHeight={375}
      />
      {/*<ContactUsSection userType="recruiter" minHeight={325} />*/}
    </PublicLayout>
  );
};

export default ForRestaurants;
