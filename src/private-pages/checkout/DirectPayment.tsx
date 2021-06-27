import { alertError, alertInfo, alertSuccess } from "@matchii-dev/react-component-library";
import { RouteComponentProps } from "@reach/router";
import React, { useEffect } from "react";
import {
  useCreatePaymentCheckoutSessionMutation,
  useProcessSuccessfulCheckoutSessionMutation
} from "../../generated/graphqlHooks";
import { useUser } from "../../hooks/authHooks";
import { useStripePromise } from "../../hooks/contextHooks";
import { useQueryParams } from "../../hooks/routeHooks";
import { auth } from "../../services/firebaseService";

type DirectPaymentProps = RouteComponentProps;

const DirectPayment: React.FC<DirectPaymentProps> = () => {
  const query = useQueryParams();
  const user = useUser();
  console.log(user);
  const sessionId = query.get("session_id");
  const stripePromise = useStripePromise();

  const [createCheckoutSession] = useCreatePaymentCheckoutSessionMutation({
    variables: {
      quantity: 1
    }
  });
  const [processSuccessfulCheckoutSession] = useProcessSuccessfulCheckoutSessionMutation();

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
          <h3>Stubborn Attachments</h3>
          <h5>$20.00</h5>
        </div>
      </div>
      <button
        id="checkout-button"
        role="link"
        onClick={async () => {
          const stripe = await stripePromise;
          const { data } = await createCheckoutSession();
          const result = await stripe.redirectToCheckout({
            sessionId: data.createPaymentCheckoutSession
          });
          if (result.error) {
            alertError(result.error.message);
          }
        }}
      >
        Checkout
      </button>
    </section>
  );
};

export default DirectPayment;
