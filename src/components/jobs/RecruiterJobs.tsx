import { Typography } from "@mui/material";
import { navigate } from "gatsby";
import React from "react";
import {
  useQuestionnaireResultProgressQuery,
  useRecruiterJobsQuery
} from "../../generated/graphqlHooks";
import { useUser } from "../../hooks/authHooks";
import PrivateLayout from "../../layout/PrivateLayout";
import BoxLayout from "../BoxLayout";
import LoadingComponent from "../LoadingComponent";
import PageTitle from "../PageTitle";
import RecruiterJobPreview from "./RecruiterJobPreview";

const RecruiterJobs = () => {
  const { data, loading } = useRecruiterJobsQuery();
  const { data: progressData, loading: loadingProgress } = useQuestionnaireResultProgressQuery();
  const user = useUser();
  const canAddNewJob =
    user.emailVerified && progressData && progressData.questionnaireResultProgress === 100;

  return (
    <PrivateLayout disableHorizontalGuttersMobile>
      <>
        <PageTitle
          title="Your Jobs"
          subtitle="View all your previous and current job postings"
          action={{
            icon: "add",
            onClick: () => navigate("/app/jobs/create"),
            disabled: !canAddNewJob,
            disabledTooltipText: user.emailVerified
              ? "Please complete the questionnaire first"
              : "Please verify your email first"
          }}
        />
        {loading || loadingProgress ? (
          <LoadingComponent />
        ) : (
          <BoxLayout>
            {data && !data.recruiterJobs.length ? (
              <Typography variant="h6" align="center">
                This is where your jobs would appear
              </Typography>
            ) : (
              data.recruiterJobs.map((job, index) => (
                <RecruiterJobPreview
                  job={job}
                  key={job._id}
                  withDivider={index !== data.recruiterJobs.length - 1}
                />
              ))
            )}
          </BoxLayout>
        )}
      </>
    </PrivateLayout>
  );
};

export default RecruiterJobs;
