// Hook that gets page's query parameters
import { useLocation } from "@reach/router";

export const useQueryParams = () => {
  return new URLSearchParams(useLocation().search);
};
