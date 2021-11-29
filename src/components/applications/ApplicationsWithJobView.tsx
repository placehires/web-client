import { makeStyles } from "@matchii-dev/react-component-library";
import { Grid, useMediaQuery } from "@mui/material";
import { Theme } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import classNames from "classnames";
import { navigate } from "gatsby";
import React, { useEffect } from "react";
import { Helmet } from "react-helmet";
import { TOOLBAR_HEIGHT } from "../../constants/styles";
import { ApplicationWithJobFieldsFragment } from "../../generated/graphqlTypes";
import PrivateLayout from "../../layout/PrivateLayout";
import BoxLayout from "../BoxLayout";
import ApplicantJobPreview from "../jobs/ApplicantJobPreview";
import JobDetails from "../jobs/JobDetails";
import LoadingComponent from "../LoadingComponent";
import PageTitle from "../PageTitle";

type ApplicationsWithJobViewProps = {
  title: string;
  subtitle: string;
  emptyDataText: string;
  applications: ApplicationWithJobFieldsFragment[] | undefined;
  loading: boolean;
  getNavigationPath: (application: ApplicationWithJobFieldsFragment) => string;
  showApplicationInfo?: boolean;
};

const ApplicationsWithJobView: React.FC<ApplicationsWithJobViewProps> = ({
  title,
  subtitle,
  emptyDataText,
  applications,
  loading,
  getNavigationPath,
  showApplicationInfo
}) => {
  const { classes } = useStyles();
  const [selectedApplicationIndex, setSelectedApplicationIndex] = React.useState(-1);
  const smDown = useMediaQuery((theme: Theme) => theme.breakpoints.down("md"));
  const selectedApplication = (applications || [])[selectedApplicationIndex];

  useEffect(() => {
    if (!selectedApplication && selectedApplicationIndex > 0)
      setSelectedApplicationIndex(selectedApplicationIndex - 1);
  }, [selectedApplication]); // eslint-disable-line

  return (
    <>
      <Helmet>
        <style>{`body { overflow-y: ${!smDown ? "hidden" : "initial"}; }`}</style>
      </Helmet>
      <PrivateLayout disableGutters={!smDown} className={classes.layout}>
        <PageTitle title={title} subtitle={subtitle} marginTop />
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
                {!applications?.length ? (
                  <Typography variant="h6" align="center">
                    {emptyDataText}
                  </Typography>
                ) : (
                  <div>
                    {applications.map((application, index) => (
                      <ApplicantJobPreview
                        key={application.job._id}
                        job={application.job}
                        applicationInfo={showApplicationInfo ? application : undefined}
                        withDivider={index !== applications.length - 1}
                        onClick={() => {
                          if (smDown) {
                            navigate(getNavigationPath(application));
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

const useStyles = makeStyles()((theme, _, createRef) => {
  const bodyContainer = {
    ref: createRef(),
    minHeight: 0
  };

  return {
    layout: {
      [theme.breakpoints.up("md")]: {
        height: `calc(100vh - ${TOOLBAR_HEIGHT}px)})`
      },
      [`& .${bodyContainer.ref}`]: {
        minHeight: 0
      }
    },
    bodyContainer,
    fullHeightDesktop: {
      ...fullHeightDesktop(theme)
    },
    boxLayout: {
      ...fullHeightDesktop(theme),
      overflow: "auto"
    }
  };
});

export default ApplicationsWithJobView;
