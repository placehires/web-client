import MDX from "@mdx-js/runtime";
import { MDXRenderer } from "gatsby-plugin-mdx";
import React from "react";
import { CatchError } from "./CatchError";

type RenderMarkdownProps = {
  children: string;
  // option for parse and render in runtime
  runtime?: boolean;
};

const RenderMarkdown: React.FC<RenderMarkdownProps> = ({ children, runtime }) => {
  return (
    <CatchError>
      {runtime ? <MDX>{children}</MDX> : <MDXRenderer>{children}</MDXRenderer>}
    </CatchError>
  );
};

export default RenderMarkdown;
