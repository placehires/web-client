import React from "react";
import { PrivacyPolicyTemplate } from "../../templates/privacy-policy";
import * as MDX from '@mdx-js/runtime'

const PrivacyPolicyPreview = ({ widgetFor, entry }: any) => {
  console.log(widgetFor("body"));
  console.log(entry.getIn(["data", "body"]))
  console.log(<MDX>{widgetFor("body")}</MDX>)
  const a = <MDX>{widgetFor("body")}</MDX>;
  console.log(typeof a)
  return <PrivacyPolicyTemplate content={entry.getIn(["data", "body"])} />
};

export default PrivacyPolicyPreview;
