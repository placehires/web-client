import { graphql, useStaticQuery } from "gatsby";
import React from "react";
import demo1 from "../assets/videos/applicantDemo1.mp4";
import demo2 from "../assets/videos/applicantDemo2.mp4";
import InfoWithVideo from "../components/public/InfoWithVideo";
import RecoveryPlansLink from "../components/public/RecoveryPlansLink";
import { useVideoAnalytics } from "../hooks/analyticsHooks";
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
  const headerImage = imagesQueryResult.headerImage.childImageSharp.gatsbyImageData;
  const videoEventProps1 = useVideoAnalytics(VIDEO1_TITLE);
  const videoEventProps2 = useVideoAnalytics(VIDEO2_TITLE);

  return (
    <PublicLayout
      headerImage={headerImage}
      headerPageTitle="For Applicants"
      seoTitle="Success and Ease with One Application"
    >
      <InfoWithVideo
        subHeader="SAVE TIME WITH JUST ONE APPLICATION"
        header="INNOVATING TO PROVIDE A BETTER JOB HUNTING EXPERIENCE"
        content={
          <>
            Job searching can be a very time-consuming process. Gone are the days of filtering
            through every post for a match in skills and experience. Matchii’s one application to
            all applicable posting is the new way to go! Simply just fill out one dedicated
            questionnaire and upload your resume. The rest is on us to do the dirty work that you no
            longer have to worry about.
            <br />
            <br />
            Want to know how it works? Watch a sneak peek of the Matchii Experience below!
          </>
        }
        videos={[
          { label: VIDEO1_TITLE, src: demo1, eventProps: videoEventProps1 },
          { label: VIDEO2_TITLE, src: demo2, eventProps: videoEventProps2 }
        ]}
      />
      <RecoveryPlansLink
        subtitle="LESS TIME ON APPLICATIONS"
        title="More time for you"
        minHeight={375}
      />
      {/*<ContactUsSection userType="applicant" minHeight={325} />*/}
    </PublicLayout>
  );
};

export default ForApplicants;
