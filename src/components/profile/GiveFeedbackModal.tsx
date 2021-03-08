import { Container, Dialog, DialogContent, Grid, TextField, Typography } from "@material-ui/core";
import React, { FormEvent, useState } from "react";
import {  useCreateFeedbackMutation } from "../../generated/graphqlTypes";
import withAuthentication, { AuthInjectedProps } from "../../hocs/withAuthentication";
import DialogTitleWithClose from "../dialog/DialogTitleWithClose";
import { differenceInMonths } from "date-fns";
import BoxLayout from "../BoxLayout";
import Rating from "@material-ui/lab/Rating";
import ExtendedButton from "../ExtendedButton";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { handleInputChangeWithName } from "../../utils/utils";
import { alertSuccess } from "../../services/notificationService";

interface GiveFeedbackModalProps extends AuthInjectedProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const GiveFeedbackModal: React.FC<GiveFeedbackModalProps> = ({ open, setOpen, user }) => {
  const handleClose = () => setOpen(false);
  const classes = useStyles();


  const [formValues, setFormValues] = useState({ rating: 0, message: ""});
  const [createFeedback, { loading }] = useCreateFeedbackMutation();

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
    alertSuccess("Feedback submitted")
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <Container maxWidth="md" className={classes.container}>
        <DialogTitleWithClose onClose={handleClose}>
          <Typography component="h1" variant="h4">
            Give us your feedback
          </Typography>
        </DialogTitleWithClose>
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
              <span>
                <ExtendedButton
                  variant="contained"
                  color="primary"
                  type="submit"
                  loading={loading}
                >
                  Save
                </ExtendedButton>
              </span>
            </div>
          </form>
        </BoxLayout>
    </Dialog>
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

export default withAuthentication(GiveFeedbackModal);
