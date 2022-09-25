import { Container } from "@mui/material";
import { graphql } from "gatsby";
import { getImage } from "gatsby-plugin-image";
import React from "react";
import InfoWithVideo from "../components/public/InfoWithVideo";
import IntroSection from "../components/public/IntroSection";
import SignUpFormLink from "../components/public/SignUpFormLink";
import PublicLayout from "../layout/PublicLayout";

const ForRestaurants: React.FC<any> = ({ data }) => {
  const {
    mdx: {
      fields: {
        frontmatter: {
          seoTitle,
          header,
          contentText,
          videoTitle,
          videoThumbnail,
          video,
          actionSubtitle,
          actionTitle
        }
      }
    },
    headerImage: headerImageRes
  } = data;
  const headerImage = getImage(headerImageRes);

  return (
    <PublicLayout seoTitle={seoTitle}>
      <IntroSection image={headerImage} title="Restaurants" imageOverlay />
      <Container>
        <InfoWithVideo
          header={header}
          content={contentText}
          video={{ src: video, title: videoTitle, thumbnail: videoThumbnail }}
        />
        <SignUpFormLink subtitle={actionSubtitle} title={actionTitle} type="business" />
      </Container>
      {/*<ContactUsSection userType="recruiter" minHeight={325} />*/}
    </PublicLayout>
  );
};

export const restaurantsPageQuery = graphql`
  query RestaurantsPage($id: String!) {
    mdx(id: { eq: $id }) {
      fields {
        frontmatter {
          seoTitle
          header
          contentText
          videoTitle
          videoThumbnail
          video
          actionSubtitle
          actionTitle
        }
      }
    }

    headerImage: file(relativePath: { eq: "forRestaurants.png" }) {
      ...fluidImage
    }
  }
`;

export default ForRestaurants;
