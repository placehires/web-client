import { Grid, useMediaQuery } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import classNames from "classnames";
import { navigate } from "gatsby";
import React from "react";
import { Helmet } from "react-helmet";
import { TOOLBAR_HEIGHT } from "../../constants/styles";
import { useMatchedJobsQuery } from "../../generated/graphqlHooks";
import { Job } from "../../generated/graphqlTypes";
import { useUser } from "../../hooks/authHooks";
import PrivateLayout from "../../layout/PrivateLayout";
import BoxLayout from "../BoxLayout";
import LoadingComponent from "../LoadingComponent";
import PageTitle from "../PageTitle";
import ApplicantJobPreview from "./ApplicantJobPreview";
import JobDetails from "./JobDetails";

const ApplicantJobs = () => {
  const { data, loading } = useMatchedJobsQuery(); // TODO: update
  const classes = useStyles();
  const [selectedJob, setSelectedJob] = React.useState<Job>(null);
  const smDown = useMediaQuery((theme: Theme) => theme.breakpoints.down("sm"));
  const user = useUser();

  return (
    <>
      <Helmet>
        <style>{`body { overflow-y: ${!smDown ? "hidden" : "initial"}; }`}</style>
      </Helmet>
      <PrivateLayout disableGutters={!smDown} className={classes.layout}>
        <PageTitle title="Jobs" subtitle="View new job based on your job preferences" marginTop />
        {loading ? (
          <LoadingComponent />
        ) : (
          <Grid
            container
            className={classNames(classes.bodyContainer, {
              [classes.fullHeightDesktop]: selectedJob
            })}
          >
            <Grid item xs={12} md={selectedJob ? 5 : 12} className={classes.fullHeightDesktop}>
              <BoxLayout withoutMargin={!smDown} className={classes.boxLayout}>
                {!data || !data.matchedJobs.length ? (
                  <Typography variant="h6" align="center">
                    This is where new jobs would appear
                  </Typography>
                ) : (
                  <div>
                    {data.matchedJobs.map((job, index) => (
                      <ApplicantJobPreview
                        key={job._id}
                        job={job}
                        withDivider={index !== data.matchedJobs.length - 1}
                        onClick={() => {
                          if (smDown) {
                            navigate(job._id);
                          } else {
                            setSelectedJob(job);
                          }
                        }}
                      />
                    ))}
                  </div>
                )}
              </BoxLayout>
            </Grid>
            {!smDown && selectedJob && (
              <Grid item md={7} className={classes.fullHeightDesktop}>
                <BoxLayout withoutMargin className={classes.boxLayout}>
                  <JobDetails
                    job={selectedJob}
                    company={selectedJob.company}
                    application={{
                      _id: "whatever",
                      applicantId: user.uid // TODO: pull jobs with applications relevant to recruiter only
                    }}
                  />
                </BoxLayout>
              </Grid>
            )}
            <Grid />
          </Grid>
        )}
      </PrivateLayout>
    </>
  );
};

const fullHeightDesktop = (theme: Theme) => ({
  [theme.breakpoints.up("md")]: {
    height: "100%"
  }
});

const useStyles = makeStyles((theme: Theme) => ({
  layout: {
    [theme.breakpoints.up("md")]: {
      height: `calc(100vh - ${TOOLBAR_HEIGHT}px)})`
    },
    "& $bodyContainer": {
      minHeight: 0
    }
  },
  bodyContainer: {
    minHeight: 0
  },
  fullHeightDesktop: {
    ...fullHeightDesktop(theme)
  },
  boxLayout: {
    ...fullHeightDesktop(theme),
    overflow: "auto"
  }
}));

export default ApplicantJobs;
