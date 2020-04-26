import React from "react";

type HTMLTextProps = {
  content: string;
};

const HTMLText: React.FC<HTMLTextProps> = ({ content }) => {
  return <div dangerouslySetInnerHTML={{ __html: content }} />;
};

export default HTMLText;
