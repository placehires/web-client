import { Grid, useMediaQuery } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import classNames from "classnames";
import { navigate } from "gatsby";
import React, { useEffect } from "react";
import { Helmet } from "react-helmet";
import { TOOLBAR_HEIGHT } from "../../constants/styles";
import { useApplicantCreatedApplicationsQuery } from "../../generated/graphqlHooks";
import PrivateLayout from "../../layout/PrivateLayout";
import BoxLayout from "../BoxLayout";
import LoadingComponent from "../LoadingComponent";
import PageTitle from "../PageTitle";
import ApplicantJobPreview from "./ApplicantJobPreview";
import JobDetails from "./JobDetails";

const ApplicantJobs = () => {
  const { data, loading } = useApplicantCreatedApplicationsQuery({
    fetchPolicy: "network-only",
    nextFetchPolicy: "cache-first"
  });
  const classes = useStyles();
  const [selectedApplicationIndex, setSelectedApplicationIndex] = React.useState(-1);
  const smDown = useMediaQuery((theme: Theme) => theme.breakpoints.down("sm"));
  const selectedApplication = (data?.applicantCreatedApplications || [])[selectedApplicationIndex];

  useEffect(() => {
    if (!selectedApplication && selectedApplicationIndex > 0)
      setSelectedApplicationIndex(selectedApplicationIndex - 1);
  }, [selectedApplication]);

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
              [classes.fullHeightDesktop]: selectedApplication
            })}
          >
            <Grid
              item
              xs={12}
              md={selectedApplication ? 5 : 12}
              className={classes.fullHeightDesktop}
            >
              <BoxLayout withoutMargin={!smDown} className={classes.boxLayout}>
                {!data || !data.applicantCreatedApplications.length ? (
                  <Typography variant="h6" align="center">
                    This is where new jobs would appear
                  </Typography>
                ) : (
                  <div>
                    {data.applicantCreatedApplications.map((application, index) => (
                      <ApplicantJobPreview
                        key={application.job._id}
                        job={application.job}
                        withDivider={index !== data.applicantCreatedApplications.length - 1}
                        onClick={() => {
                          if (smDown) {
                            navigate(application.job._id);
                          } else {
                            setSelectedApplicationIndex(index);
                          }
                        }}
                      />
                    ))}
                  </div>
                )}
              </BoxLayout>
            </Grid>
            {!smDown && selectedApplication && (
              <Grid item md={7} className={classes.fullHeightDesktop}>
                <BoxLayout withoutMargin className={classes.boxLayout}>
                  <JobDetails
                    job={selectedApplication.job}
                    company={selectedApplication.job.company}
                    application={selectedApplication}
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
