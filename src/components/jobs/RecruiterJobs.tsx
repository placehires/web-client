import { Typography } from "@material-ui/core";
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
    <PrivateLayout maxWidth="md" disableHorizontalGuttersMobile>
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
        ) : data && !data.recruiterJobs.length ? (
          <BoxLayout>
            <Typography variant="h6" align="center">
              This is where your jobs would appear
            </Typography>
          </BoxLayout>
        ) : (
          data.recruiterJobs.map((job) => <RecruiterJobPreview job={job} key={job._id} />)
        )}
      </>
    </PrivateLayout>
  );
};

export default RecruiterJobs;
