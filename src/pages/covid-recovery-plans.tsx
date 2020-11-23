import { graphql, useStaticQuery } from "gatsby";
import React from "react";

import HalfHalfSection from "../components/public/HalfHalfSection";
import InfoSection from "../components/public/InfoSection";
import PublicLayout from "../layout/PublicLayout";

const IMAGE_QUERY = graphql`
  query {
    image1: file(relativePath: { eq: "covidRecoveryPlan.png" }) {
      ...fluidImage
    }

    socialMediaBoost: file(relativePath: { eq: "socialMediaBoost.png" }) {
      ...fluidImage
    }

    modernLook: file(relativePath: { eq: "modernLook.png" }) {
      ...fluidImage
    }

    connections: file(relativePath: { eq: "connections.png" }) {
      ...fluidImage
    }

    betterProspect: file(relativePath: { eq: "betterProspect.png" }) {
      ...fluidImage
    }
  }
`;

const CovidRecoveryPlansPage = () => {
  const imagesQuery = useStaticQuery(IMAGE_QUERY);
  const headerImage = imagesQuery.image1.childImageSharp.fluid;
  const socialMediaBoost = imagesQuery.socialMediaBoost.childImageSharp.fluid;
  const modernLook = imagesQuery.modernLook.childImageSharp.fluid;
  const betterProspect = imagesQuery.betterProspect.childImageSharp.fluid;
  const connections = imagesQuery.connections.childImageSharp.fluid;

  return (
    <PublicLayout headerPageTitle="Covid Recovery Plans" headerImage={headerImage}>
      <InfoSection
        middleHeader
        subHeader="SAVE TIME WITH ONE WITH JUST ONE APPLICATION"
        header={
          <>
            Strange Times…
            <br />
            But a better tomorrow starts with you.
          </>
        }
      >
        While we all suffer because of the restrictions of lockdown, there is an opportunity for all
        of us to redevelop our identities and make the best out of the worst situation.
        <br />
        <br />
        From the restaurant front, we still wanted to still be able to help you. Although hiring may
        not be your pertinent issue, there are other services that we still over that will
        collectively help you to get over this current hump. In need of a quick sales boost but
        don’t have the marketing tools to do so? Here at Matchii, we have partnered with various
        marketing groups who are driven to help restaurants promote at times of need.
        <br />
        <br />
        From the student front, we are offering services to help you improve your resume to appeal
        to more employers. We have partnered with HR specialists who have a wealth of experience
        with resume structure and content who are more than experienced enough to help you stand out
        to the restaurant of your dreams more. Connect with a Matchii Representative here.
      </InfoSection>
      <HalfHalfSection
        leftSectionProps={{
          image: socialMediaBoost,
          subtitle: "SOCIAL MEDIA BOOST",
          title: <>Improve traction and sales</>,
          text:
            "Improve traction and sales volume with a marketing boost. Take the first step by developing a social media presence. Let us help you with our marketing specialists to promote your restaurants to a wider target audience for a gain in brand awareness.",
          buttonText: "Restaurant form",
          to: "https://forms.gle/fm7a6UHgKPo4VT1q9",
          externalLink: "new-window"
        }}
        rightSectionProps={{
          image: betterProspect,
          subtitle: "A BETTER PROSPECT",
          title: <>Stand out more to your dream&nbsp;job</>,
          text:
            "Developing and curating your resumes exemplifies not only effort but professionalism. Let us help by improving the content of your resume for key words to better match you to big restaurants.",
          buttonText: "Applicant Form",
          to: "https://forms.gle/F4ucZxkmpLbJ3qa59",
          externalLink: "new-window"
        }}
      />
    </PublicLayout>
  );
};

export default CovidRecoveryPlansPage;
