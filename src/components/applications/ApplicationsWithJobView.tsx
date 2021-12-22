import { Box, Grid, useMediaQuery } from "@mui/material";
import { Theme } from "@mui/material/styles";
import React, { useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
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
  applications,
  loading,
  getNavigationPath,
  showApplicationInfo
}) => {
  const [selectedApplicationIndex, setSelectedApplicationIndex] = React.useState(0);
  const smDown = useMediaQuery((theme: Theme) => theme.breakpoints.down("md"));
  const selectedApplication = (applications || [])[selectedApplicationIndex];

  useEffect(() => {
    if (!selectedApplication && selectedApplicationIndex > 0)
      setSelectedApplicationIndex(selectedApplicationIndex - 1);
  }, [selectedApplication]); // eslint-disable-line

  const applicationCardList = applications?.map((application, index) => (
    <ApplicantJobPreview
      key={application.job._id}
      job={application.job}
      applicationInfo={showApplicationInfo ? application : undefined}
      isSelected={index === selectedApplicationIndex}
      onClick={() => {
        setSelectedApplicationIndex(index);
        // if (smDown) {
        //   navigate(getNavigationPath(application));
        // } else {
        // }
      }}
    />
  ));

  return (
    <>
      <PrivateLayout>
        <PageTitle title={title} subtitle={subtitle} marginTop />
        {loading ? (
          <LoadingComponent />
        ) : (
          <Grid container spacing={3}>
            <Grid item sm={4} xs={12}>
              <Box
                sx={{
                  display: {
                    xs: "none",
                    sm: "block",
                    overflow: "auto",
                    maxHeight: `calc(100vh - ${TOOLBAR_HEIGHT}px - 75px - 3rem)`
                  }
                }}
              >
                {applicationCardList}
              </Box>
              <Box
                sx={{
                  display: {
                    xs: "block",
                    sm: "none"
                  },
                  ".customSlider": {
                    ".slick-dots": {
                      position: "relative",
                      bottom: 0,
                      "li button:before": {
                        fontSize: 10,
                        color: "primary.main"
                      }
                    }
                  }
                }}
              >
                <Slider className="customSlider" dots adaptiveHeight arrows={false}>
                  {applicationCardList}
                </Slider>
              </Box>
            </Grid>
            {selectedApplication && (
              <Grid item xs={12} sm={8}>
                <BoxLayout
                  withoutMargin
                  sx={{
                    overflow: "auto",
                    maxHeight: `calc(100vh - ${TOOLBAR_HEIGHT}px - 75px - 3rem)`
                  }}
                >
                  <JobDetails
                    job={selectedApplication.job}
                    company={selectedApplication.job.company}
                    application={selectedApplication}
                    withCompanyAvatar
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

export default ApplicationsWithJobView;
