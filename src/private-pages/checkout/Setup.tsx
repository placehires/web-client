import { alertInfo, alertSuccess } from "@matchii-dev/react-component-library";
import { Button } from "@mui/material";
import { RouteComponentProps } from "@reach/router";
import React, { useEffect } from "react";
import { useProcessSuccessfulCheckoutSessionMutation } from "../../generated/graphqlHooks";
import { useQueryParams } from "../../hooks/routeHooks";
import { useSetupCheckout } from "../../hooks/stripeHooks";
import { auth } from "../../services/firebaseService";

type SubscriptionProps = RouteComponentProps;

const Setup: React.FC<SubscriptionProps> = () => {
  const query = useQueryParams();
  const sessionId = query.get("session_id");
  const navigateToSetupCheckout = useSetupCheckout();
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
      <Button onClick={navigateToSetupCheckout}>Billing Portal</Button>
    </section>
  );
};

export default Setup;
