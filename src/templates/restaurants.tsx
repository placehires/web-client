import { graphql } from "gatsby";
import { getImage } from "gatsby-plugin-image";
import React from "react";
import InfoWithVideo from "../components/public/InfoWithVideo";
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
    <PublicLayout headerImage={headerImage} headerPageTitle="For Restaurants" seoTitle={seoTitle}>
      <InfoWithVideo
        header={header}
        content={contentText}
        videos={[{ label: videoTitle, src: video, eventProps: videoEventProps1 }]}
      />
      <SignUpFormLink subtitle={actionSubtitle} title={actionTitle} minHeight={375} />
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
