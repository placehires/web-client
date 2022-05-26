import { Grid, Typography } from "@mui/material";
import React from "react";
import { SubscriptionPlan } from "../../generated/graphqlTypes";
import PricingCard from "./PricingCard";

type PricingProps = {
  title: string;
};

const Pricing: React.FC<PricingProps> = ({ title }) => {
  return (
    <>
      <Typography variant="h3" align="center" color="primary" gutterBottom>
        {title}
      </Typography>
      <Typography variant="h5" align="center" color="textSecondary" maxWidth={500} margin="auto">
        You will only be billed at the end of each month, based on number applicants you have
        received from us
      </Typography>
      <Grid container spacing={2} justifyContent="center" mt={2}>
        <Grid item xs={12} sm={6}>
          <PricingCard
            type={SubscriptionPlan.Basic}
            monthlyPrice={0}
            // TODO more generalized PricingCard description and/or connect with netlify CMS
            description={["$4 per applied applicant", "$6 per filtered applicant"]}
            buttonVariant="contained"
          />
        </Grid>
      </Grid>
    </>
  );
};

export default Pricing;
