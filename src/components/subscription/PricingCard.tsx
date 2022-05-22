import { LoadingButton } from "@mui/lab";
import { Box, Card, CardActions, CardContent, CardHeader, Typography } from "@mui/material";
import { alertError } from "@placehires/react-component-library";
import React, { useState } from "react";
import { useCreateSubscriptionCheckoutSessionMutation } from "../../generated/graphqlHooks";
import { SubscriptionPlan } from "../../generated/graphqlTypes";
import { useStripePromise } from "../../hooks/stripeHooks";
import { useLoadingWrapper } from "../../hooks/loadingHooks";

type PricingCardProps = {
  type: SubscriptionPlan;
  monthlyPrice: number;
  description: string[];
  buttonVariant?: "outlined" | "contained";
  /** Success url to redirect to after successful payment. Defaults to current location */
  successUrl?: string;
  /** Cancel url. Defaults to current location */
  cancelUrl?: string;
};

const PricingCard: React.FC<PricingCardProps> = ({
  type,
  monthlyPrice,
  description,
  buttonVariant = "outlined",
  successUrl = window.location.href,
  cancelUrl = window.location.href
}) => {
  const stripePromise = useStripePromise();
  const [createSubscriptionCheckoutSession] = useCreateSubscriptionCheckoutSessionMutation();
  const [loadWrap, loading] = useLoadingWrapper();

  const handleSubscribeRedirect = () => {
    return loadWrap(async () => {
      const stripe = await stripePromise;
      const { data } = await createSubscriptionCheckoutSession({
        variables: {
          plan: SubscriptionPlan.Basic,
          successUrl,
          cancelUrl
        }
      });
      const result = await stripe.redirectToCheckout({
        sessionId: data.createSubscriptionCheckoutSession
      });
      if (result.error) {
        alertError(result.error.message);
      }
    })
  };

  return (
    <Card>
      <CardHeader
        title={type}
        titleTypographyProps={{ align: "center" }}
        subheaderTypographyProps={{
          align: "center"
        }}
        sx={{
          backgroundColor: (theme) => theme.palette.secondary.main
        }}
      />
      <CardContent>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "baseline",
            mb: 2
          }}
        >
          <Typography variant="h5" color="text.primary">
            ${monthlyPrice} per month
          </Typography>
        </Box>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {description.map((line) => (
            <Typography component="li" align="center" key={line}>
              {line}
            </Typography>
          ))}
        </ul>
      </CardContent>
      <CardActions>
        <LoadingButton
          fullWidth
          variant={buttonVariant}
          onClick={handleSubscribeRedirect}
          loading={loading}
        >
          Subscribe to {type}
        </LoadingButton>
      </CardActions>
    </Card>
  );
};

export default PricingCard;
