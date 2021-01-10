import { Typography } from "@material-ui/core";
import { graphql } from "gatsby";
import { MDXRenderer } from "gatsby-plugin-mdx";
import React from "react";

import PublicLayout from "../layout/PublicLayout";

type PrivacyPolicyTemplateProps = {
  content: string;
};

export const PrivacyPolicyTemplate: React.FC<PrivacyPolicyTemplateProps> = ({ content }) => {
  return (
    <PublicLayout seoTitle="Privacy Policy" bodyPadding>
      <Typography variant="h2" component="h1" align="center" gutterBottom>
        Privacy Policy
      </Typography>
      <MDXRenderer>{content}</MDXRenderer>
    </PublicLayout>
  );
};

type PrivacyPolicyProps = {
  data: any;
};

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ data }) => {
  return <PrivacyPolicyTemplate content={data.mdx.body} />;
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
