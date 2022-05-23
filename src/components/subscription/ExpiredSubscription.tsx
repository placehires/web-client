import { LoadingButton } from "@mui/lab";
import { Stack, Typography } from "@mui/material";
import React from "react";
import { useBillingPortalRedirect } from "../../hooks/stripeHooks";

const ExpiredSubscription = () => {
  const [redirectToBilling, loading] = useBillingPortalRedirect();

  return (
    <>
      <Typography variant="h3" align="center" color="primary" gutterBottom>
        Your subscription has expired
      </Typography>
      <Typography variant="h5" align="center" color="textSecondary" maxWidth={500} margin="auto">
        You subscription hasn't been renewed. Please check if your latest invoice has been paid
      </Typography>
      <Stack alignItems="center" mt={2} >
        <LoadingButton variant="contained" onClick={() => redirectToBilling()} loading={loading}>
          Go to billing portal
        </LoadingButton>
      </Stack>
    </>
  );
};

export default ExpiredSubscription;
