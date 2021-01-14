import React,{ useEffect } from "react";
import {
useCreateCheckoutSessionMutation,
useProcessSuccessfulCheckoutSessionMutation
} from "../../generated/graphqlTypes";
import { useStripePromise } from "../../hooks/contextHooks";
import { useQueryParams } from "../../hooks/routeHooks";
import { alertInfo, alertSuccess } from "../../services/notificationService";

type PreviewProps = {
  handleClick: () => void;
};

const PreviewPage: React.FC<PreviewProps> = ({ handleClick }) => {
  const query = useQueryParams();
  const sessionId = query.get("session_id");
  const stripePromise = useStripePromise();

  const [createCheckoutSession] = useCreateCheckoutSessionMutation({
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
            sessionId: data.createCheckoutSession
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

export default PreviewPage;
