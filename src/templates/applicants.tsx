import { graphql } from "gatsby";
import { getImage } from "gatsby-plugin-image";
import React from "react";
import InfoWithVideo from "../components/public/InfoWithVideo";
import SignUpFormLink from "../components/public/SignUpFormLink";
import { useVideoAnalytics } from "../hooks/analyticsHooks";
import PublicLayout from "../layout/PublicLayout";

const ForApplicants: React.FC<any> = ({ data }) => {
  const {
    mdx: {
      frontmatter: {
        seoTitle,
        header,
        contentText,
        video1Title,
        video2Title,
        video1,
        video2,
        actionSubtitle,
        actionTitle
      }
    },
    headerImage: headerImageRes
  } = data;
  const headerImage = getImage(headerImageRes);
  const videoEventProps1 = useVideoAnalytics(video1Title);
  const videoEventProps2 = useVideoAnalytics(video2Title);

  return (
    <PublicLayout headerImage={headerImage} headerPageTitle="For Applicants" seoTitle={seoTitle}>
      <InfoWithVideo
        header={header}
        content={contentText}
        videos={[
          { label: video1Title, src: video1, eventProps: videoEventProps1 },
          { label: video2Title, src: video2, eventProps: videoEventProps2 }
        ]}
      />
      <SignUpFormLink subtitle={actionSubtitle} title={actionTitle} minHeight={375} />
      {/*<ContactUsSection userType="applicant" minHeight={325} />*/}
    </PublicLayout>
  );
};

export const applicantsPageQuery = graphql`
  query ApplicantsPage($id: String!) {
    mdx(id: { eq: $id }) {
      frontmatter {
        seoTitle
        header
        contentText
        video1Title
        video2Title
        video1
        video2
        actionSubtitle
        actionTitle
      }
    }

    headerImage: file(relativePath: { eq: "forApplicants.png" }) {
      ...fluidImage
    }
  }
`;

export default ForApplicants;
