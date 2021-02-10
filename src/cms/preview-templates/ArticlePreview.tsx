import React from "react";
import { ArticleTemplate } from "../../templates/article";

const ArticlePreview = ({ entry, widgetFor }: any) => (
  <ArticleTemplate
    content={widgetFor("body")}
    author={entry.getIn(['data', 'author'])}
    date={entry.getIn(['data', "date"])}
    summary={entry.getIn(['data', 'summary'])}
    title={entry.getIn(['data', 'title'])}
    featuredImage={widgetFor("featuredImage")}
  />
);

export default ArticlePreview;
