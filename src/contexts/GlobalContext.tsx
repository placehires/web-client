import { Stripe } from "@stripe/stripe-js";
import { loadStripe } from "@stripe/stripe-js/pure";
import React from "react";

export type GlobalState = {
  stripePromise: Promise<Stripe | null>;
};

export type GlobalContextType = {
  state: GlobalState;
  updateState: (newState: Partial<GlobalState>) => Promise<GlobalState>;
};

export const initialGlobalState = {
  stripePromise: loadStripe(process.env.GATSBY_STRIPE_KEY)
};

const GlobalContext: React.Context<GlobalContextType> = React.createContext(null);

export default GlobalContext;
