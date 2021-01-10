import { Typography } from "@material-ui/core";
import { graphql } from "gatsby";
import { MDXRenderer } from "gatsby-plugin-mdx";
import React from "react";

import RenderMarkdown from "../cms/RenderMarkdown";
import PublicLayout from "../layout/PublicLayout";

type PrivacyPolicyTemplateProps = {
  content: string;
};

export const PrivacyPolicyTemplate: React.FC<PrivacyPolicyTemplateProps> = ({ content = "" }) => {
  return (
    <>
      <Typography variant="h2" component="h1" align="center" gutterBottom>
        Privacy Policy
      </Typography>
      <RenderMarkdown>{content}</RenderMarkdown>
    </>
  );
};

type PrivacyPolicyProps = {
  data: any;
};

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ data }) => {
  return (
    <PublicLayout seoTitle="Privacy Policy" bodyPadding>
      <PrivacyPolicyTemplate content={data.mdx.body} />
    </PublicLayout>
  );
};

export const privacyPageQuery = graphql`
  query PrivacyPolicyPage($id: String!) {
    mdx(id: { eq: $id }) {
      body
      frontmatter {
        title
      }
    }
  }
`;

export default PrivacyPolicy;
