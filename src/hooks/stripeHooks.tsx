import { alertError } from "@matchii-dev/react-component-library";
import { useCreateSetupCheckoutSessionMutation } from "../generated/graphqlHooks";
import { useGlobalContext } from "./contextHooks";

export const useStripePromise = () => {
  return useGlobalContext().state.stripePromise;
};

export const useSetupCheckout = () => {
  const stripePromise = useStripePromise();
  const [createSetupCheckoutSession] = useCreateSetupCheckoutSessionMutation();

  return async () => {
    const { data } = await createSetupCheckoutSession();
    const stripe = await stripePromise;
    const result = await stripe.redirectToCheckout({
      sessionId: data.createSetupCheckoutSession
    });
    if (result.error) {
      alertError(result.error.message);
    }
  };
};
