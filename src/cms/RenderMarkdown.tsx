import { MDXRenderer } from "gatsby-plugin-mdx";
import React from "react";
import { CatchError } from "./CatchError";

type RenderMarkdownProps = {
  children: string;
};

const RenderMarkdown: React.FC<RenderMarkdownProps> = ({ children }) => {
  if (!children) children = ""
  console.log(children);
  return <CatchError>
    <MDXRenderer>{children}</MDXRenderer>
  </CatchError>;
};

export default RenderMarkdown;
