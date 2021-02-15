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
  return <RenderMarkdown runtime={preview}>{content}</RenderMarkdown>;
};

type PrivacyPolicyProps = {
  data: any;
};

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ data }) => {
  return (
    <PublicLayout headerPageTitle="Privacy Policy" contentHeavy>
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
