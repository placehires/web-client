import { useQuery } from "@apollo/client";
import pick from "lodash/pick";
import React from "react";

import { COMPANY } from "../../../apollo/operations/companyOperations.graphql";
import { CompanyQuery, CompanyQueryVariables } from "../../../generated/graphqlTypes";
import LoadingComponent from "../../LoadingComponent";
import CompanyIntro from "./CompanyIntro";
import CompanyOverview from "./CompanyOverview";

type CompanyProfileProps = {
  cid: string;
  canModify?: boolean;
};

const CompanyProfile: React.FC<CompanyProfileProps> = ({ cid, canModify }) => {
  const { data, loading, error } = useQuery<CompanyQuery, CompanyQueryVariables>(COMPANY, {
    variables: { id: cid }
  });

  if (loading) return <LoadingComponent />;
  if (error) return <h1>Oops, something went wrong</h1>;
  if (!data.company) return <h1>Company not found</h1>;
  const overviewInfo = pick(data.company, [
    "id",
    "overview",
    "website",
    "industry",
    "companySize",
    "headquarters"
  ]);

  return (
    <>
      <CompanyIntro companyInfo={data.company} canModify={canModify} />
      <CompanyOverview overviewInfo={overviewInfo} canModify={canModify} />
    </>
  );
};

export default CompanyProfile;
