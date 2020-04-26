import React from "react";
import { Link } from "gatsby";
import Typography from "@material-ui/core/Typography";
import Button from "@material-ui/core/Button";
import Grid from "@material-ui/core/Grid";

type ToAuthProps = {
  title: string;
  description: string;
  buttonText: string;
  to: string;
  login?: boolean;
};

const ToAuth: React.FC<ToAuthProps> = ({
  title,
  description,
  buttonText,
  to,
  login
}) => {
  return (
    <Grid item xs={12} sm={6}>
      <Typography component="h2" variant="h4">
        {title}
      </Typography>
      <Typography variant="subtitle1" paragraph>
        {description}
      </Typography>
      <Button
        component={Link}
        to={to}
        state={{ login }}
        variant="contained"
        color="secondary"
      >
        {buttonText}
      </Button>
    </Grid>
  );
};

export default ToAuth;
