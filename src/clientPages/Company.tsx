import React from "react";
import { RouteComponentProps } from "@reach/router";
import CompanyProfile from "../components/profile/company/CompanyProfile";

type CompanyProps = RouteComponentProps<{
  cid: string;
}>;

const Company: React.FC<CompanyProps> = ({ cid }) => {
  return <CompanyProfile cid={cid} />;
};

export default Company;
