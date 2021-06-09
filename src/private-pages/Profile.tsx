import { RouteComponentProps } from "@reach/router";
import { navigate } from "gatsby";
import React from "react";
import LoadingComponent from "../components/LoadingComponent";
import NotFoundComponent from "../components/NotFoundComponent";
import ApplicantProfile from "../components/profile/applicant/ApplicantProfile";
import RecruiterProfile from "../components/profile/recruiter/RecruiterProfile";
import { useApplicantQuery, useRecruiterWithoutCompanyQuery } from "../generated/graphqlHooks";
import withAuthentication, { AuthInjectedProps } from "../hocs/withAuthentication";
import PrivateLayout from "../layout/PrivateLayout";

interface ProfileProps extends RouteComponentProps, AuthInjectedProps {
  uid?: string;
}

const Profile: React.FC<ProfileProps> = ({ uid, user }) => {
  console.log("PROFILE");
  const {
    data: applicantData,
    loading: applicantLoading,
    error: applicantError
  } = useApplicantQuery({
    variables: { id: uid },
    skip: !uid
  });
  const {
    data: recruiterData,
    loading: recruiterLoading,
    error: recruiterError
  } = useRecruiterWithoutCompanyQuery({
    variables: { id: uid },
    skip: !uid
  });
  const loading = applicantLoading || recruiterLoading;
  const error = applicantError || recruiterError;

  if (!uid) {
    navigate(`/app/${user.uid}`, { replace: true });
    return <div />;
  }

  return (
    <PrivateLayout disableGuttersMobile>
      {loading ? (
        <LoadingComponent fixed />
      ) : error ? (
        <h1>Oops, something went wrong</h1>
      ) : applicantData?.applicant ? (
        <ApplicantProfile uid={uid} user={user} applicant={applicantData.applicant} />
      ) : recruiterData?.recruiter ? (
        <RecruiterProfile uid={uid} user={user} recruiter={recruiterData.recruiter} />
      ) : (
        <NotFoundComponent />
      )}
    </PrivateLayout>
  );
};

export default withAuthentication(Profile);
