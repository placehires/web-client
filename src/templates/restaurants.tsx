import { Container, Typography } from "@mui/material";
import { graphql } from "gatsby";
import { getImage } from "gatsby-plugin-image";
import React from "react";
import InfoWithVideo from "../components/public/InfoWithVideo";
import IntroSection from "../components/public/IntroSection";
import SignUpFormLink from "../components/public/SignUpFormLink";
import { useVideoAnalytics } from "../hooks/analyticsHooks";
import PublicLayout from "../layout/PublicLayout";

const ForRestaurants: React.FC<any> = ({ data }) => {
  const {
    mdx: {
      frontmatter: { seoTitle, header, contentText, videoTitle, video, actionSubtitle, actionTitle }
    },
    headerImage: headerImageRes
  } = data;
  const headerImage = getImage(headerImageRes);
  const videoEventProps1 = useVideoAnalytics(videoTitle);

  return (
    <PublicLayout seoTitle={seoTitle}>
      <IntroSection
        image={headerImage}
        title="For Restaurants"
        containerSx={{ height: { sm: 585, xs: 350 } }}
      >
        <Typography variant="h1" align="center" color="primary.contrastText">
          Restaurants
        </Typography>
      </IntroSection>
      <Container>
        <InfoWithVideo
          header={header}
          content={contentText}
          videos={[{ label: videoTitle, src: video, eventProps: videoEventProps1 }]}
        />
        <SignUpFormLink subtitle={actionSubtitle} title={actionTitle} minHeight={375} />
      </Container>
      {/*<ContactUsSection userType="recruiter" minHeight={325} />*/}
    </PublicLayout>
  );
};

export const restaurantsPageQuery = graphql`
  query RestaurantsPage($id: String!) {
    mdx(id: { eq: $id }) {
      frontmatter {
        seoTitle
        header
        contentText
        video1Title
        video1
        actionSubtitle
        actionTitle
      }
    }

    headerImage: file(relativePath: { eq: "forRestaurants.png" }) {
      ...fluidImage
    }
  }
`;

export default ForRestaurants;
