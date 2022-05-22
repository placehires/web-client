import { Typography, Stack } from "@mui/material";
import React from "react";
import { LoadingButton } from "@mui/lab";
import { useBillingPortalRedirect } from "../../hooks/stripeHooks";

const ExpiredSubscription = () => {
  const [redirectToBilling, loading] = useBillingPortalRedirect()

  return (
    <>
      <Typography variant="h3" align="center" color="primary" mb={3}>
        Your subscription has expired. Renew it through billing portal
      </Typography>
      <Stack alignItems="center">
      <LoadingButton
        variant="contained"
        onClick={() => redirectToBilling()}
        loading={loading}>
        Go to billing portal
      </LoadingButton>
      </Stack>
    </>
  );
};

export default ExpiredSubscription;
