import { Typography } from "@material-ui/core";
import { graphql } from "gatsby";
import React from "react";
import RenderMarkdown from "../cms/RenderMarkdown";
import PublicLayout from "../layout/PublicLayout";

type PrivacyPolicyTemplateProps = {
  content: string;
  preview?: boolean;
};

export const PrivacyPolicyTemplate: React.FC<PrivacyPolicyTemplateProps> = ({
  preview,
  content = ""
}) => {
  return (
    <>
      <Typography variant="h2" component="h1" align="center" gutterBottom>
        Privacy Policy
      </Typography>
      <RenderMarkdown runtime={preview}>{content}</RenderMarkdown>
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
    }
  }
`;

export default PrivacyPolicy;
