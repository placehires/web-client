import React from "react";
import RenderMarkdown from "../RenderMarkdown";

const MarkdownBodyPreview = ({ entry }: any) => {
  return <RenderMarkdown runtime>{entry.getIn(["data", "body"])}</RenderMarkdown>;
};

export default MarkdownBodyPreview;
