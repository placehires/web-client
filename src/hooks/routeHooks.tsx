import { NavigateFn, NavigateOptions, useLocation } from "@reach/router";
import { navigate } from "gatsby";
import { useMemo } from "react";

/** Hook that gets page's query parameters */
export const useQueryParams = () => {
  const location = useLocation();

  return useMemo(() => new URLSearchParams(location.search), [location.search]);
};
