import React from "react";
import { PrivacyPolicyTemplate } from "../../templates/privacy-policy";

const PrivacyPolicyPreview = ({ entry }: any) => {
  return <PrivacyPolicyTemplate preview content={entry.getIn(["data", "body"])} />;
};

export default PrivacyPolicyPreview;
