import { RouteComponentProps } from "@reach/router";
import React, { useState } from "react";
import PrivateLayout from "../layout/PrivateLayout";
import withAuthentication, { AuthInjectedProps } from "../hocs/withAuthentication";
import {
  Container,
  FormControl,
  FormControlLabel,
  Grid, Radio,
  RadioGroup,
  TextField,
  Typography
} from "@material-ui/core";
import Rating from '@material-ui/lab/Rating';
import { makeStyles, Theme } from "@material-ui/core/styles";
import ExtendedButton from "../components/ExtendedButton";
import BoxLayout from "../components/BoxLayout";
import Button from '@material-ui/core/Button';
import Tooltip from '@material-ui/core/Tooltip';
import { handleInputChangeWithName, separateString } from "../utils/utils";
import { navigate } from "gatsby";
import { useCreateFeedbackMutation, useLastFeedbackQuery } from "../generated/graphqlTypes";


const Feedback: React.FC<RouteComponentProps & AuthInjectedProps> = ({ user }) => {
  const classes = useStyles();
  const [formValues, setFormValues]: any = useState({ rating: 0 });
  const [createFeedback, { loading }] = useCreateFeedbackMutation();
  const {data} = useLastFeedbackQuery();

  const now = new Date()
  const timeDif = now.getTime() - data?.lastFeedback[0].createdAt.getTime()

  const handleFormChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    handleInputChangeWithName(e, formValues, setFormValues);
  };

  const handleRatingChange = (_: any, value: number) => {
    setFormValues({ ...formValues, rating: value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message = formValues.message
    const rating = parseInt(formValues.rating)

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
      </Container >

      <BoxLayout>
        <Typography variant="h4" align="center">
          <strong> Feedback </strong>
        </Typography>
        <Typography variant="subtitle2" align="center">
          Give us a rating and your feedback
        </Typography>
        <form className={classes.form} onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12} alignContent="center">
              <Typography align="center"> Please give us your rating ! </Typography>
              <Rating
                className={classes.ratingContainer}
                defaultValue={0}
                name="simple-controlled"
                onChange={handleRatingChange}
                size="large"
              />
            </Grid>
            <Grid item xs={12} sm={12}>
              <TextField
                required
                variant="outlined"
                multiline
                rows={4}
                rowsMax={6}
                name="description"
                onChange={handleFormChange}
                label="Tell us your experience"
                fullWidth
              />
            </Grid>
          </Grid>
          <div className={classes.buttonArea}>
            <Tooltip title="You can only feedback every 4 months">
              <span>
                <ExtendedButton disabled={(timeDif >= 10713600) ? false : true} variant="contained" color="primary" type="submit" loading={loading}>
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
    justifyContent: "center",
  },
}));


export default withAuthentication(Feedback);
