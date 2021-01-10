import PropTypes from "prop-types";
import React from "react";

type HtmlContentProps = {
  content: string;
  className?: string;
};

const HtmlContent: React.FC<HtmlContentProps> = ({ content, className }) => (
  <div className={className} dangerouslySetInnerHTML={{ __html: content }} />
);

export default HtmlContent;
