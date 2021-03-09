import { Button } from "@material-ui/core";
import { RouteComponentProps } from "@reach/router";
import React, { useEffect } from "react";
import {
  SubscriptionPlan,
  useCreateBillingPortalSessionMutation,
  useCreateSubscriptionCheckoutSessionMutation,
  useProcessSuccessfulCheckoutSessionMutation
} from "../../generated/graphqlTypes";
import { useUser } from "../../hooks/authHooks";
import { useStripePromise } from "../../hooks/contextHooks";
import { useQueryParams } from "../../hooks/routeHooks";
import { auth } from "../../services/firebaseService";
import { alertError, alertInfo, alertSuccess } from "../../services/notificationService";
import { navigateOut } from "../../utils/browser";

type SubscriptionProps = RouteComponentProps;

const Subscription: React.FC<SubscriptionProps> = () => {
  const query = useQueryParams();
  const sessionId = query.get("session_id");
  const stripePromise = useStripePromise();
  const user = useUser();

  const [createSubscriptionCheckoutSession] = useCreateSubscriptionCheckoutSessionMutation({
    variables: {
      plan: SubscriptionPlan.Basic
    }
  });
  const [processSuccessfulCheckoutSession] = useProcessSuccessfulCheckoutSessionMutation();
  const [createBillingPortalSessionMutation] = useCreateBillingPortalSessionMutation();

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
      <Button
        id="checkout-button"
        role="link"
        onClick={async () => {
          const stripe = await stripePromise;
          const { data } = await createSubscriptionCheckoutSession();
          const result = await stripe.redirectToCheckout({
            sessionId: data.createSubscriptionCheckoutSession
          });
          if (result.error) {
            alertError(result.error.message);
          }
        }}
      >
        Checkout
      </Button>
      <Button
        onClick={async () => {
          console.log("BOOm");
          createBillingPortalSessionMutation().then(({ data }) => {
            console.log(data.createBillingPortalSession);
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
