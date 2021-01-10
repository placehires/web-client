import React from "react";

import { PrivacyPolicyTemplate } from "../../templates/privacy-policy";

const PrivacyPolicyPreview = ({ entry, widgetFor }: any) => (
  <PrivacyPolicyTemplate content={widgetFor("body")} />
);

export default PrivacyPolicyPreview;
