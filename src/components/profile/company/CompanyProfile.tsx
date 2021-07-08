import { pick } from "lodash";
import React from "react";
import { useCompanyQuery } from "../../../generated/graphqlHooks";
import LoadingComponent from "../../LoadingComponent";
import CompanyIntro from "./CompanyIntro";
import CompanyOverview from "./CompanyOverview";

type CompanyProfileProps = {
  cid: string;
  canModify?: boolean;
};

const CompanyProfile: React.FC<CompanyProfileProps> = ({ cid, canModify }) => {
  const { data, loading, error } = useCompanyQuery({
    variables: { id: cid }
  });

  if (loading) return <LoadingComponent />;
  if (error) return <h1>Oops, something went wrong</h1>;
  if (!data.company) return <h1>Company not found</h1>;
  const overviewInfo = pick(data.company, [
    "_id",
    "overview",
    "website",
    "industryName",
    "companySize",
    "headquarters",
    "industryId"
  ]);

  return (
    <>
      <CompanyIntro companyInfo={data.company} canModify={canModify} />
      <CompanyOverview overviewInfo={overviewInfo} canModify={canModify} />
    </>
  );
};

export default CompanyProfile;
