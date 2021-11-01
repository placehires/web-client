import { useLocation } from "@reach/router";

/** Hook that gets page's query parameters */
export const useQueryParams = () => {
  return new URLSearchParams(useLocation().search);
};
