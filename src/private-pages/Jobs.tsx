import { Typography } from "@material-ui/core";
import { RouteComponentProps } from "@reach/router";
import { navigate } from "gatsby";
import React from "react";
import BoxLayout from "../components/BoxLayout";
import JobPreview from "../components/jobs/JobPreview";
import LoadingComponent from "../components/LoadingComponent";
import NotFoundComponent from "../components/NotFoundComponent";
import PageTitle from "../components/PageTitle";
import { RECRUITER_ROLE } from "../constants/general";
import {
  useQuestionnaireResultProgressQuery,
  useRecruiterJobsQuery
} from "../generated/graphqlHooks";
import withAuthentication, { AuthInjectedProps } from "../hocs/withAuthentication";
import PrivateLayout from "../layout/PrivateLayout";

interface JobsProps extends RouteComponentProps, AuthInjectedProps {}

const Jobs: React.FC<JobsProps> = ({ user }) => {
  const { data, loading, error } = useRecruiterJobsQuery({
    skip: user.role != RECRUITER_ROLE
  });
  const { data: progressData, loading: loadingProgress } = useQuestionnaireResultProgressQuery();
  const canAddNewJob =
    user.emailVerified && progressData && progressData.questionnaireResultProgress === 100;
  if (user.role != RECRUITER_ROLE) return <NotFoundComponent />;

  return (
    <PrivateLayout maxWidth="md" disableHorizontalGuttersMobile>
      {loading || loadingProgress ? (
        <LoadingComponent />
      ) : error ? (
        <h1>{error.message}</h1>
      ) : (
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
          {data && !data.recruiterJobs.length ? (
            <BoxLayout>
              <Typography variant="h6" align="center">
                This is where your jobs would appear
              </Typography>
            </BoxLayout>
          ) : (
            data.recruiterJobs.map((job) => (
              <JobPreview job={{ ...job, recruiterId: user.uid }} key={job._id} />
            ))
          )}
        </>
      )}
    </PrivateLayout>
  );
};

export default withAuthentication(Jobs);
