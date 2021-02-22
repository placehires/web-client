import React from "react";
import { BlogPostTemplate } from "../../templates/blog-post";

const BlogPostPreview = ({ entry, getAsset }: any) => {
  const image = entry.getIn(["data", "featuredImage"]);
  const src = getAsset(image);
  return (
    <BlogPostTemplate
      preview
      content={entry.getIn(["data", "body"])}
      author={entry.getIn(["data", "author"])}
      date={entry.getIn(["data", "date"])}
      summary={entry.getIn(["data", "summary"])}
      title={entry.getIn(["data", "title"])}
      imgSrc={src}
    />
  );
};

export default BlogPostPreview;
