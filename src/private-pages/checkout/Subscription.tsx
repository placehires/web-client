import { alertError, alertInfo, alertSuccess } from "@matchii-dev/react-component-library";
import { Button } from "@material-ui/core";
import { RouteComponentProps } from "@reach/router";
import React, { useEffect } from "react";
import {
  useCreateBillingPortalSessionMutation,
  useCreateSubscriptionCheckoutSessionMutation,
  useProcessSuccessfulCheckoutSessionMutation
} from "../../generated/graphqlHooks";
import { SubscriptionPlan } from "../../generated/graphqlTypes";
import { useStripePromise } from "../../hooks/contextHooks";
import { useQueryParams } from "../../hooks/routeHooks";
import { auth } from "../../services/firebaseService";
import { navigateOut } from "../../utils/browserUtils";

type SubscriptionProps = RouteComponentProps;

const Subscription: React.FC<SubscriptionProps> = () => {
  const query = useQueryParams();
  const sessionId = query.get("session_id");
  const stripePromise = useStripePromise();

  const [createSubscriptionCheckoutSession] = useCreateSubscriptionCheckoutSessionMutation();
  const [processSuccessfulCheckoutSession] = useProcessSuccessfulCheckoutSessionMutation();
  const [createBillingPortalSessionMutation] = useCreateBillingPortalSessionMutation();

  const selectPlan = async (plan: SubscriptionPlan) => {
    const stripe = await stripePromise;
    const { data } = await createSubscriptionCheckoutSession({
      variables: {
        plan
      }
    });
    const result = await stripe.redirectToCheckout({
      sessionId: data.createSubscriptionCheckoutSession
    });
    if (result.error) {
      alertError(result.error.message);
    }
  };

  useEffect(() => {
    if (query.get("success")) {
      alertSuccess("Order placed! You will receive an email confirmation.");
    }
    if (query.get("canceled")) {
      alertInfo("Continue to shop around and checkout when you're ready.", "Order canceled");
    }
    if (sessionId) {
      processSuccessfulCheckoutSession({
        variables: {
          sessionId
        }
      }).then(() => console.log(auth.currentUser.getIdToken(true)));
    }
  }, []);

  return (
    <section>
      <div className="product">
        <img src="https://i.imgur.com/EHyR2nP.png" alt="The cover of Stubborn Attachments" />
        <div className="description">
          <h3>Monthly Subscription</h3>
          <h5>$10.00</h5>
        </div>
      </div>
      <Button color="primary" onClick={() => selectPlan(SubscriptionPlan.BASIC)}>
        Basic Plan
      </Button>
      <Button color="secondary" onClick={() => selectPlan(SubscriptionPlan.PREMIUM)}>
        Checkout
      </Button>
      <Button
        onClick={async () => {
          createBillingPortalSessionMutation().then(({ data }) => {
            navigateOut(data.createBillingPortalSession);
          });
        }}
      >
        Billing Portal
      </Button>
    </section>
  );
};

export default Subscription;
