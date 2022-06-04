import type { Stripe } from "@stripe/stripe-js";

let stripe: Stripe;

export const getStripe = async () => {
  if (!stripe) {
    const { loadStripe } = await import("@stripe/stripe-js");
    stripe = await loadStripe(process.env.GATSBY_STRIPE_KEY);
  }
  return stripe;
};
