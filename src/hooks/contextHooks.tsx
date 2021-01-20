import { useContext } from "react";
import GlobalContext, { GlobalContextType } from "../contexts/GlobalContext";

export const useGlobalContext = () => useContext<GlobalContextType>(GlobalContext);

export const useStripePromise = () => {
  return useGlobalContext().state.stripePromise;
};
