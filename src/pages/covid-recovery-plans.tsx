import { Button, Container, Grid, Typography } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import { Link, graphql, useStaticQuery } from "gatsby";
import GatsbyImage from "gatsby-image";
import React from "react";

import BackgroundImage from "../components/BackgroundImage";
import ContactUsSection from "../components/public/ContactUsSection";
import HalfHalfSection from "../components/public/HalfHalfSection";
import InfoSection from "../components/public/InfoSection";
import MiddleHeader from "../components/public/MiddleHeader";
import {
  FULL_SCREEN_WIDTH,
  LAYOUT_PADDING,
  TEXT_CAPITALIZE,
  headerBottomBorder,
  noBackgroundWrapper
} from "../constants/styles";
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
        buttonText="For restaurants"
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
      </InfoSection>
      <HalfHalfSection
        leftSectionProps={{
          image: socialMediaBoost,
          subtitle: "SOCIAL MEDIA BOOST",
          title: <>Improve traction and sales</>,
          text:
            "Improve traction and sales volume with a marketing boost. Take the first step by developing a social media presence. Let us help you with our marketing specialists to promote your restaurants to a wider target audience for a gain in brand awareness."
        }}
        rightSectionProps={{
          image: modernLook,
          subtitle: "A MODERN LOOK",
          title: <>Improve image of your restaurant</>,
          text:
            "Say goodbye to old pictures of your menu. Automate and translate your menus with us. A small step but an important step to diversify target audience and improve customer impressions of your restaurant."
        }}
      />
      <InfoSection buttonText="For applicants" minHeight={300}>
        From the student front, we are offering services to help you improve your resume to appeal
        to more employers. We have partnered with HR specialists who have a wealth of experience
        with resume structure and content who are more than experienced enough to help you stand out
        to the restaurant of your dreams more. Connect with a Matchii Representative here.
      </InfoSection>
      <HalfHalfSection
        leftSectionProps={{
          image: betterProspect,
          subtitle: "A BETTER PROSPECT",
          title: <>Stand out more to your dream&nbsp;job</>,
          text:
            "Developing and curating your resumes exemplifies not only effort but professionalism. Let us help by improving the content of your resume for key words to better match you to big restaurants."
        }}
        rightSectionProps={{
          image: connections,
          subtitle: "A MODERN LOOK",
          title: <>Connect with more</>,
          text:
            "Connect with other applicants who are in the same boat as you. Learn a thing or two from applicants who are in the same position as you. Connect and potentially be friends with more people in your industry. Quarantine can be less lonely if you take the step."
        }}
      />
    </PublicLayout>
  );
};

export default CovidRecoveryPlansPage;
