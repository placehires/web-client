import { MDXRenderer } from "gatsby-plugin-mdx";
import React from "react";

import { CatchError } from "./CatchError";

type RenderMarkdownProps = {
  children: string;
};

const RenderMarkdown: React.FC<RenderMarkdownProps> = ({ children = "" }) => (
  <CatchError>
    <MDXRenderer>{children}</MDXRenderer>
  </CatchError>
);

export default RenderMarkdown;
