import { MDXRenderer } from "gatsby-plugin-mdx";
import React from "react";

import { CatchError } from "./CatchError";

type RenderMarkdownProps = {
  md: string;
};

const RenderMarkdown: React.FC<RenderMarkdownProps> = ({ md = "" }) => (
  <CatchError>
    <MDXRenderer>{md}</MDXRenderer>
  </CatchError>
);

export default RenderMarkdown;
