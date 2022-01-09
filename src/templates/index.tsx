import { Container } from "@mui/material";
import { graphql } from "gatsby";
import { getImage } from "gatsby-plugin-image";
import React from "react";
import LandingSection1 from "../components/public/landing/LandingSection1";
import LandingSection2 from "../components/public/landing/LandingSection2";
import LandingSection3 from "../components/public/landing/LandingSection3";
import LandingSection4 from "../components/public/landing/LandingSection4";
import LandingSection5 from "../components/public/landing/LandingSection5";
import LandingSection6 from "../components/public/landing/LandingSection6";
import LandingSection7 from "../components/public/landing/LandingSection7";
import LandingSection8 from "../components/public/landing/LandingSection8";
import { signUpFormUrl } from "../constants/general";
import PublicLayout from "../layout/PublicLayout";

const HomePage: React.FC<any> = ({ data }) => {
  const {
    mdx: {
      fields: {
        frontmatter: {
          seoTitle,
          mastheadTitle,
          mastheadContent,
          experienceContent,
          benefit1Icon,
          benefit2Icon,
          benefit3Icon,
          benefit1Title,
          benefit1Content,
          benefit2Title,
          benefit2Content,
          benefit3Title,
          benefit3Content,
          step1Title,
          step2Title,
          step3Title,
          step1Content,
          step2Content,
          step3Content,
          forRestaurantsTitle,
          forApplicantsTitle
        }
      }
    },
    image1,
    restaurants,
    applicants,
    theHub,
    theBridge
  } = data;

  const headerImage = getImage(image1);
  const restaurantsImage = getImage(restaurants);
  const applicantsImage = getImage(applicants);
  const bridgeImage = getImage(theBridge);
  const hubImage = getImage(theHub);
  const benefits = [
    {
      icon: benefit1Icon,
      title: benefit1Title,
      description: benefit1Content
    },
    {
      icon: benefit2Icon,
      title: benefit2Title,
      description: benefit2Content
    },
    {
      icon: benefit3Icon,
      title: benefit3Title,
      description: benefit3Content
    }
  ];
  const linkList = [
    {
      image: restaurantsImage,
      title: forRestaurantsTitle,
      buttonText: "For Restaurants",
      to: "/restaurants"
    },
    {
      image: applicantsImage,
      title: forApplicantsTitle,
      buttonText: "For Applicants",
      to: "/applicants",
      imageStyle: { objectPosition: "center top" }
    }
  ];
  return (
    <PublicLayout seoTitle={seoTitle}>
      <LandingSection1
        image={headerImage}
        title={mastheadTitle}
        description={mastheadContent}
        signUpFormUrl={signUpFormUrl}
      />
      <Container>
        <LandingSection2 bridgeImage={bridgeImage} hubImage={hubImage} />
        <LandingSection3 experienceContent={experienceContent} />
        <LandingSection4 benefits={benefits} />
      </Container>
      <LandingSection5 title={step1Title} description={step1Content} />
      <LandingSection6 title={step2Title} description={step2Content} />
      <LandingSection7 title={step3Title} description={step3Content} />
      <LandingSection8 data={linkList} />
    </PublicLayout>
  );
};

export const homePageQuery = graphql`
  query HomePage($id: String!) {
    mdx(id: { eq: $id }) {
      fields {
        frontmatter {
          seoTitle
          mastheadTitle
          mastheadContent
          experienceContent
          benefit1Icon
          benefit1Title
          benefit1Content
          benefit2Icon
          benefit2Title
          benefit2Content
          benefit3Icon
          benefit3Title
          benefit3Content
          step1Title
          step2Title
          step3Title
          step1Content
          step2Content
          step3Content
          forRestaurantsTitle
          forApplicantsTitle
        }
      }
    }

    image1: file(relativePath: { eq: "home1.png" }) {
      ...fluidImage
    }

    restaurants: file(relativePath: { eq: "restaurantsIntro.png" }) {
      ...fluidImage
    }

    applicants: file(relativePath: { eq: "applicantsIntro.png" }) {
      ...fluidImage
    }

    theHub: file(relativePath: { eq: "theHub.png" }) {
      ...fluidImage
    }

    theBridge: file(relativePath: { eq: "theBridge.png" }) {
      ...fluidImage
    }
  }
`;

export default HomePage;
