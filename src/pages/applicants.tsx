import { graphql, useStaticQuery } from "gatsby";
import React from "react";

import ContactUsSection from "../components/public/ContactUsSection";
import InfoWithVideo from "../components/public/InfoWithVideo";
import { useVideoAnalytics } from "../hooks/analyticsHooks";
import video from "../images/demo.mp4";
import PublicLayout from "../layout/PublicLayout";

const IMAGE_QUERY = graphql`
  query {
    headerImage: file(relativePath: { eq: "forApplicants.png" }) {
      ...fluidImage
    }
  }
`;

const VIDEO1_TITLE = "Recruiting candidates";
const VIDEO2_TITLE = "Find your dream job in seconds";

const ForApplicants = () => {
  const imagesQueryResult = useStaticQuery(IMAGE_QUERY);
  const headerImage = imagesQueryResult.headerImage.childImageSharp.fluid;
  const videoEventProps1 = useVideoAnalytics(VIDEO1_TITLE);
  const videoEventProps2 = useVideoAnalytics(VIDEO2_TITLE);

  return (
    <PublicLayout headerImage={headerImage} headerPageTitle="For Applicants">
      <InfoWithVideo
        subHeader="TIME SAVING. COST EFFECTIVE. SATISFACTION."
        header="INNOVATING TO PROVIDE A BETTER JOB HUNTING EXPERIENCE"
        content={
          <>
            Matchii is the dream platform for applicants like you. We want to showcase you to
            employers as more than just a resume or cover letter, highlighting you for what you are
            for. We are able to do this through an application system that will measure different
            personality and performance variables and match you with restaurants that will help you
            reach your careers together. <br />
            <br />
            Traditionally, job searching can take lots of time and we have both/all experienced it.
            Matchii’s unique system will automatically apply to every job on the platform, only
            requiring you to do 1 application.
            <br />
            <br />
            If not convinced on joining Matchii yet, watch the following videos:
          </>
        }
        videos={[
          { label: VIDEO1_TITLE, src: video, eventProps: videoEventProps1 },
          { label: VIDEO2_TITLE, src: video, eventProps: videoEventProps2 }
        ]}
      />
      <ContactUsSection userType="applicant" minHeight={325} />
    </PublicLayout>
  );
};

export default ForApplicants;
