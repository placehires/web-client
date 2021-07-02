import { useEffect } from "react";
import { usePositionsLazyQuery } from "../generated/graphqlHooks";

export const useIndustryPositions = (industryId: string) => {
  const [loadPositions, data] = usePositionsLazyQuery();

  useEffect(() => {
    if (industryId !== undefined && loadPositions)
      loadPositions({
        variables: { industry: industryId }
      });
  }, [industryId, loadPositions]);

  return { ...data, loading: industryId && data.loading };
};
