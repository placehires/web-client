import { Container, Grid, TextField, Typography } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Tooltip from "@material-ui/core/Tooltip";
import Rating from "@material-ui/lab/Rating";
import { RouteComponentProps } from "@reach/router";
import { differenceInMonths } from "date-fns";
import React, { useState } from "react";
import BoxLayout from "../components/BoxLayout";
import ExtendedButton from "../components/ExtendedButton";
import { useCreateFeedbackMutation, useLastFeedbackQuery } from "../generated/graphqlTypes";
import withAuthentication, { AuthInjectedProps } from "../hocs/withAuthentication";
import PrivateLayout from "../layout/PrivateLayout";
import { handleInputChangeWithName } from "../utils/utils";

const Feedback: React.FC<RouteComponentProps & AuthInjectedProps> = ({ user }) => {
  const classes = useStyles();
  const [formValues, setFormValues] = useState({ rating: 0, message: "" });
  const [createFeedback, { loading }] = useCreateFeedbackMutation();
  const { data } = useLastFeedbackQuery();
  const canSubmitFeedback =
    differenceInMonths(new Date(), new Date(data?.lastFeedback?.createdAt)) >= 4;

  const handleFormChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    handleInputChangeWithName(e, formValues, setFormValues);
  };

  const handleRatingChange = (_: any, value: number) => {
    setFormValues({ ...formValues, rating: value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { message } = formValues;
    const rating = formValues.rating;

    await createFeedback({
      variables: {
        message,
        rating
      }
    });
  };

  return (
    <PrivateLayout>
      <Container maxWidth="md" className={classes.container}>
        <Typography component="h1" variant="h4">
          Give us your feed back
        </Typography>
      </Container>

      <BoxLayout>
        <Typography variant="h4" align="center">
          <strong> Feedback </strong>
        </Typography>
        <Typography variant="subtitle2" align="center">
          Give us a rating and your feedback
        </Typography>
        <form className={classes.form} onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography align="center"> Please give us your rating ! </Typography>
              <div className={classes.ratingContainer}>
                <Rating
                  name="feedback-rating"
                  value={formValues.rating}
                  onChange={handleRatingChange}
                  size="large"
                />
              </div>
            </Grid>
            <Grid item xs={12} sm={12}>
              <TextField
                name="message"
                required
                variant="outlined"
                multiline
                rows={4}
                rowsMax={6}
                onChange={handleFormChange}
                label="Tell us your experience"
                fullWidth
              />
            </Grid>
          </Grid>
          <div className={classes.buttonArea}>
            <Tooltip title="You can only feedback every 4 months">
              <span>
                <ExtendedButton
                  disabled={!canSubmitFeedback}
                  variant="contained"
                  color="primary"
                  type="submit"
                  loading={loading}
                >
                  Send
                </ExtendedButton>
              </span>
            </Tooltip>
          </div>
        </form>
      </BoxLayout>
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
  },
  form: {
    marginTop: theme.spacing(3)
  },
  buttonArea: {
    display: "flex",
    justifyContent: "flex-end",
    marginTop: theme.spacing(3)
  },
  ratingContainer: {
    display: "flex",
    justifyContent: "center"
  }
}));

export default withAuthentication(Feedback);
