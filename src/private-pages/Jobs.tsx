import { Typography } from "@material-ui/core";
import { RouteComponentProps } from "@reach/router";
import { navigate } from "gatsby";
import React from "react";
import BoxLayout from "../components/BoxLayout";
import JobPreview from "../components/jobs/JobPreview";
import LoadingComponent from "../components/LoadingComponent";
import PageTitle from "../components/PageTitle";
import { APPLICANT_ROLE, RECRUITER_ROLE } from "../constants/general";
import { LAYOUT_PADDING } from "../constants/styles";
import { useRecruiterJobsQuery } from "../generated/graphqlHooks";
import withAuthentication, { AuthInjectedProps } from "../hocs/withAuthentication";
import PrivateLayout from "../layout/PrivateLayout";
import ApplicantJobs from "../components/jobs/ApplicantJobs";
import NotFoundComponent from "../components/NotFoundComponent";

interface JobsProps extends RouteComponentProps, AuthInjectedProps {}

const Jobs: React.FC<JobsProps> = ({ user }) => {
  const { data, loading, error } = useRecruiterJobsQuery({
    skip: user.role != RECRUITER_ROLE
  });
  if (user.role == APPLICANT_ROLE) return <ApplicantJobs />;

  else if (user.role == RECRUITER_ROLE) return (
    <PrivateLayout maxWidth="md" disableHorizontalGuttersMobile>
      {loading ? (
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
              onClick: () => navigate("/app/jobs/create")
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
  else return <NotFoundComponent />;
};

export default withAuthentication(Jobs);
