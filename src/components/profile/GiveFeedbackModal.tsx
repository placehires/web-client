import { ItemOperationsDialog } from "@matchii-dev/react-component-library";
import { TextField, Typography } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Rating from "@material-ui/lab/Rating";
import React, { useState } from "react";
import { useCreateFeedbackMutation } from "../../generated/graphqlHooks";
import { handleInputChangeWithName } from "../../utils/inputUtils";
import { alertSuccess } from "../../utils/popupUtils";

interface GiveFeedbackModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const GiveFeedbackModal: React.FC<GiveFeedbackModalProps> = ({ open, setOpen }) => {
  const classes = useStyles();

  const [formValues, setFormValues] = useState({ rating: 0, message: "" });
  const [createFeedback, { loading }] = useCreateFeedbackMutation();

  const handleFormChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    handleInputChangeWithName(e, formValues, setFormValues);
  };

  const handleRatingChange = (_: any, value: number) => {
    setFormValues({ ...formValues, rating: value });
  };

  const handleClose = () => setOpen(false);

  const handleSubmit = async () => {
    const { message, rating } = formValues;

    await createFeedback({
      variables: {
        message,
        rating
      }
    });
    alertSuccess("Feedback submitted");
    handleClose();
  };

  return (
    <ItemOperationsDialog
      open={open}
      onClose={handleClose}
      title="Leave Feedback"
      onSave={handleSubmit}
      loadingSave={loading}
      saveText="Submit"
    >
      <Typography align="center"> Please give us your rating!</Typography>
      <div className={classes.ratingContainer}>
        <Rating
          name="feedback-rating"
          value={formValues.rating}
          onChange={handleRatingChange}
          size="large"
        />
      </div>
      <TextField
        name="message"
        required
        variant="outlined"
        multiline
        rows={4}
        rowsMax={6}
        onChange={handleFormChange}
        label="Details"
        fullWidth
      />
    </ItemOperationsDialog>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  ratingContainer: {
    display: "flex",
    justifyContent: "center",
    marginBottom: theme.spacing(2)
  }
}));

export default GiveFeedbackModal;
