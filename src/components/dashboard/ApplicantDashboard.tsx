import { Button, Grid, Hidden, Typography } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import React, { useState } from "react";
import { APPLICANT_ROLE, APPLICATION_STATUS_VALUES } from "../../constants/general";
import { LAYOUT_PADDING } from "../../constants/styles";
import { useApplicantApplicationsQuery } from "../../generated/graphqlTypes";
import BoxLayout from "../BoxLayout";
import LoadingComponent from "../LoadingComponent";
import CircularProgressWithLabel from "../progress/CircularProgressWithLabel";
import DashboardTop from "./DashboardTop";
import InfoBox from "./InfoBox";
import MatchCard from "./MatchCard";
import QuestionnaireBox from "./QuestionnaireBox";

const ApplicantDashboard = () => {
  const classes = useStyles();
  const { data, loading, error } = useApplicantApplicationsQuery();
  const questionnaireProgressValue = 60; // TODO: get progress
  let numNewMatches = 0;
  let numUpcomingInterviews = 0;

  if (data) {
    data.applicantApplications.forEach(({ status }) => {
      if (status == APPLICATION_STATUS_VALUES.CREATED) {
        numNewMatches++;
      } else if (status == APPLICATION_STATUS_VALUES.SELECTED_FOR_INTERVIEW) {
        numUpcomingInterviews++;
      }
    });
  }
  const [upcomingInterviews, setUpcomingInterviews] = useState(numUpcomingInterviews);

  if (loading) return <LoadingComponent fixed />;
  if (error) return <h1>{error.message}</h1>;

  const addInterview = () => {
    setUpcomingInterviews(upcomingInterviews + 1);
  };

  return (
    <>
      <DashboardTop numNewMatches={numNewMatches} />
      <Grid container spacing={3} className={classes.grid} justify="flex-end">
        <Grid item xs={12}>
          <QuestionnaireBox progressValue={questionnaireProgressValue}/>
        </Grid>
        <Grid item xs={6}>
          <InfoBox type="newMatches" value={numNewMatches} />
        </Grid>
        <Grid item xs={6}>
          <InfoBox type="upcomingInterviews" value={numUpcomingInterviews} />
        </Grid>
        <Grid item xs={12}>
          <BoxLayout>
            <div>
              <Typography variant="h6">Jobs You Have Matched With</Typography>
              <Typography variant="body1" color="textSecondary">
                Private to you.
              </Typography>
              {!numNewMatches ? (
                <Typography variant="h5">
                  You don't have any new matches today. Try again tomorrow maybe!
                </Typography>
              ) : (
                data.applicantApplications.map(
                  (application) =>
                    application.status == APPLICATION_STATUS_VALUES.CREATED && (
                      <MatchCard
                        application={application}
                        userRole={APPLICANT_ROLE}
                        key={application.id}
                        callback={addInterview}
                      />
                    )
                )
              )}
            </div>
          </BoxLayout>
        </Grid>
      </Grid>
    </>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  grid: {
    marginTop: theme.spacing(LAYOUT_PADDING)
  }
}));

export default ApplicantDashboard;
