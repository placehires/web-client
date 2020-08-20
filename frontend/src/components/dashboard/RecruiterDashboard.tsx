import React, {useState} from "react";
import { Typography, Grid, Button, Hidden } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { LAYOUT_PADDING } from "../../styles/variables";
import BoxLayout from "../BoxLayout";
import { useQuery } from "@apollo/react-hooks";
import { RecruiterApplicationsByStatusQuery } from "../../generated/graphqlTypes";
import { RECRUITER_APPLICATIONS_BY_STATUS } from "../../apollo/operations/applicationOperations";
import LoadingComponent from "../LoadingComponent";
import { APPLICATION_STATUS_VALUES, RECRUITER_ROLE } from "../../utils/constants";
import MatchCard from "./MatchCard";
import DashboardTop from "./DashboardTop";
import InfoBox from "./InfoBox";

const RecruiterDashboard = () => {
  const { data: underReviewData, loading: underReviewLoading, error: underReviewError, refetch: underReviewRefetch } = useQuery<
    RecruiterApplicationsByStatusQuery
  >(RECRUITER_APPLICATIONS_BY_STATUS, {
    variables: { status: APPLICATION_STATUS_VALUES.UNDER_REVIEW }
  });
  const { data: selectedData, loading: selectedLoading, error: selectedError, refetch: selectedRefetch } = useQuery<
    RecruiterApplicationsByStatusQuery
  >(RECRUITER_APPLICATIONS_BY_STATUS, {
    variables: { status: APPLICATION_STATUS_VALUES.SELECTED_FOR_INTERVIEW }
  });
  let numNewMatches, numUpcomingInterviews;

  const refetchData = async () => {
    await selectedRefetch();
    await underReviewRefetch();
  }

  const classes = useStyles();

  const loading = underReviewLoading || selectedLoading;
  const error = underReviewError || selectedError;

  if (loading) return <LoadingComponent />;
  if (error) return <h1>{error.message}</h1>;

  numNewMatches = underReviewData?.recruiterApplicationsByStatus.length || 0;
  numUpcomingInterviews = selectedData?.recruiterApplicationsByStatus.length || 0;

  return (
    <div className={classes.main}>
      <DashboardTop numNewMatches={numNewMatches} />
      <Grid container spacing={3} className={classes.grid} justify="flex-end">
        <Grid item xs={12}>
          <BoxLayout>
            <div className={classes.matchingApplication}>
              <div>
                <Typography variant="h6">Matching Application</Typography>
                <Typography variant="body1" color="textSecondary">
                  <Hidden mdDown>
                    Complete the application for accurate matching. By fulfilling one <br />
                    application, you can get matched with others.{" "}
                  </Hidden>
                </Typography>
              </div>
              <Button variant="contained" color="primary">
                <Typography noWrap>Resume </Typography>
              </Button>
            </div>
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
              <Typography variant="h6">Students You Have Matched With</Typography>
              <Typography variant="body1" color="textSecondary">
                Private to you.
              </Typography>
              {!numNewMatches ? (
                <Typography variant="h5">
                  You don't have any new matches today. Try again tomorrow maybe!
                </Typography>
              ) : (
                underReviewData.recruiterApplicationsByStatus.map((application) => (
                  <MatchCard
                    application={application}
                    userRole={RECRUITER_ROLE}
                    key={application.id}
                    callback={refetchData}
                  />
                ))
              )}
            </div>
          </BoxLayout>
        </Grid>
      </Grid>
    </div>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  main: {},
  grid: {
    margin: `${theme.spacing(LAYOUT_PADDING)} auto`,
    maxWidth: theme.breakpoints.values.md
  },
  matchingApplication: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between"
  }
}));

export default RecruiterDashboard;
