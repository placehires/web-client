import type { Stripe } from "@stripe/stripe-js";

let stripe: Stripe;

export const getStripe = async () => {
  if (!stripe) {
    const stripeModule = await import("@stripe/stripe-js");
    stripe = await stripeModule.loadStripe(process.env.GATSBY_STRIPE_KEY);
  }
  return stripe;
};
