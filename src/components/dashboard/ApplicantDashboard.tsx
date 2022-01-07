import { makeStyles } from "@matchii-dev/react-component-library";
import { Grid, Typography } from "@mui/material";
import React, { useState } from "react";
import { APPLICANT_ROLE } from "../../constants/general";
import { LAYOUT_PADDING } from "../../constants/styles";
import {
  useApplicantViewableApplicationsQuery,
  useQuestionnaireResultProgressQuery
} from "../../generated/graphqlHooks";
import { ApplicationStatus } from "../../generated/graphqlTypes";
import BoxLayout from "../BoxLayout";
import LoadingComponent from "../LoadingComponent";
import DashboardTop from "./DashboardTop";
import InfoBox from "./InfoBox";
import MatchCard from "./MatchCard";
import QuestionnaireBox from "./QuestionnaireBox";

const ApplicantDashboard = () => {
  const { classes } = useStyles();
  const { data, loading, error } = useApplicantViewableApplicationsQuery();
  const { data: questionnaireProgressData, loading: loadingQuestionnaireProgress } =
    useQuestionnaireResultProgressQuery();
  let numNewMatches = 0;
  let numUpcomingInterviews = 0;

  if (data) {
    data.applicantViewableApplications.forEach(({ status }) => {
      if (status == ApplicationStatus.CREATED) {
        numNewMatches++;
      } else if (status == ApplicationStatus.SELECTED_FOR_INTERVIEW) {
        numUpcomingInterviews++;
      }
    });
  }
  const [upcomingInterviews, setUpcomingInterviews] = useState(numUpcomingInterviews);

  if (loading || loadingQuestionnaireProgress) return <LoadingComponent fixed />;
  if (error) return <h1>{error.message}</h1>;

  const addInterview = () => {
    setUpcomingInterviews(upcomingInterviews + 1);
  };

  numNewMatches = 0; // TODO: remove
  return (
    <>
      <DashboardTop numNewMatches={numNewMatches} />
      <Grid container spacing={3} className={classes.grid} justifyContent="flex-end">
        {questionnaireProgressData.questionnaireResultProgress !== 100 && (
          <Grid item xs={12}>
            <QuestionnaireBox
              progressValue={questionnaireProgressData.questionnaireResultProgress}
            />
          </Grid>
        )}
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
                data.applicantViewableApplications.map(
                  (application) =>
                    application.status == ApplicationStatus.CREATED && (
                      // TODO: update or remove
                      <MatchCard
                        application={application}
                        userRole={APPLICANT_ROLE}
                        key={application._id}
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

const useStyles = makeStyles()((theme) => ({
  grid: {
    marginTop: theme.spacing(LAYOUT_PADDING)
  }
}));

export default ApplicantDashboard;
