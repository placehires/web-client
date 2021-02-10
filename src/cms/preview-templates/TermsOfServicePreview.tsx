import React from "react";
import { TermsOfServiceTemplate } from "../../templates/terms-of-service";

const TermsOfServicePreview = ({ entry }: any) => {
  return <TermsOfServiceTemplate preview content={entry.getIn(["data", "body"])} />;
};

export default TermsOfServicePreview;
