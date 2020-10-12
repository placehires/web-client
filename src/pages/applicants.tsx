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
          { label: "Recruiting candidates", src: video },
          { label: "Find your dream job in seconds", src: video }
        ]}
      />
      <ContactUsSection userType="applicant" minHeight={325} />
    </PublicLayout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  bodyWrapper: {
    ...noBackgroundWrapper()
  }
}));

export default ForApplicants;
