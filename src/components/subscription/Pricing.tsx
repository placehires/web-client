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
      <Typography variant="h3" align="center" color="primary" mb={3}>
        {title}
      </Typography>
      <Grid container spacing={2} justifyContent="center">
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
