import React from "react";
import { ArticleTemplate } from "../../templates/article";

const ArticlePreview = ({ entry, getAsset }: any) => {
  const image = entry.getIn(["data", "featuredImage"]);
  const src = getAsset(image);
  return (
    <ArticleTemplate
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

export default ArticlePreview;
