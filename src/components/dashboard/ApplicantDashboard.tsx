import { useQuery } from "@apollo/client";
import { Button, Grid, Hidden, Typography } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import React, { useState } from "react";

import { APPLICANT_APPLICATIONS } from "../../apollo/operations/applicationOperations";
import { APPLICANT_ROLE, APPLICATION_STATUS_VALUES } from "../../constants/general";
import { LAYOUT_PADDING } from "../../constants/styles";
import { ApplicantApplicationsQuery } from "../../generated/graphqlTypes";
import BoxLayout from "../BoxLayout";
import CircularProgressWithLabel from "../CircularProgressWithLabel";
import LoadingComponent from "../LoadingComponent";
import DashboardTop from "./DashboardTop";
import InfoBox from "./InfoBox";
import MatchCard from "./MatchCard";

const ApplicantDashboard = () => {
  const classes = useStyles();
  const { data, loading, error } = useQuery<ApplicantApplicationsQuery>(APPLICANT_APPLICATIONS);
  const questionnaireProgressValue = 60;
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
          <BoxLayout className={classes.matchingApplicationWrapper}>
            <CircularProgressWithLabel
              value={questionnaireProgressValue}
              color="inherit"
              backgroundColor="default"
              xsSize={135}
            />
            <div>
              <Typography variant="h6" className={classes.matchingApplicationText}>
                Matching Application
              </Typography>
              <Typography variant="body1" color="textSecondary">
                <Hidden mdDown>
                  Complete the application for accurate matching. By fulfilling one <br />
                  application, you can get matched with others.
                </Hidden>
              </Typography>
            </div>
            <Button variant="contained" className={classes.questionnaireButton}>
              <Typography noWrap color="primary">
                {questionnaireProgressValue ? "Resume" : "Start"}
              </Typography>
            </Button>
          </BoxLayout>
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
  },
  matchingApplicationWrapper: {
    backgroundColor: "#513291",
    border: "1px solid #BCBCBC",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    color: "#fff"
  },
  matchingApplicationText: {
    [theme.breakpoints.only("xs")]: {
      width: "min-content",
      textAlign: "center"
    }
  },
  questionnaireButton: {
    backgroundColor: "#fff",
    textTransform: "none"
  }
}));

export default ApplicantDashboard;
