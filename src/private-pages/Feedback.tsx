import { RouteComponentProps } from "@reach/router";
import React from "react";
import PrivateLayout from "../layout/PrivateLayout";
import withAuthentication, { AuthInjectedProps } from "../hocs/withAuthentication";
import { Container, Typography } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { LAYOUT_PADDING } from "../constants/styles";


const Feedback: React.FC<RouteComponentProps & AuthInjectedProps> = ({ user }) => {
  const classes = useStyles();

  return (
    <PrivateLayout>
      <Container maxWidth="md" className={classes.container}>
        <Typography component="h1" variant="h4">
          Give us your feed back
        </Typography>
      </Container >




    </PrivateLayout>
  );
};


const useStyles = makeStyles((theme: Theme) => ({
  container: {
    position: "relative",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: theme.spacing(2)
  }
}));


export default withAuthentication(Feedback);
