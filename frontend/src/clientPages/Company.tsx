import React from "react";
import CompanyProfile from "../components/profile/company/CompanyProfile";
import { RouteComponentProps } from "@reach/router";

interface CompanyProps
  extends RouteComponentProps<{
    cid: string;
  }> {}

const Company: React.FC<CompanyProps> = ({ cid }) => {
  return <CompanyProfile cid={cid} />;
};

export default Company;
