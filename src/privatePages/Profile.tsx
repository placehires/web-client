import { useQuery } from "@apollo/client";
import { RouteComponentProps } from "@reach/router";
import { navigate } from "gatsby";
import React from "react";

import { APPLICANT } from "../apollo/operations/applicantOperations";
import { RECRUITER_WITHOUT_COMPANY } from "../apollo/operations/recruiterOperations";
import LoadingComponent from "../components/LoadingComponent";
import NotFoundComponent from "../components/NotFoundComponent";
import ApplicantProfile from "../components/profile/applicant/ApplicantProfile";
import RecruiterProfile from "../components/profile/recruiter/RecruiterProfile";
import { APPLICANT_ROLE, RECRUITER_ROLE } from "../constants/general";
import { ApplicantQuery } from "../generated/graphqlTypes";
import withAuthentication, { AuthInjectedProps } from "../hocs/withAuthentication";
import PrivateLayout from "../layout/PrivateLayout";

interface ProfileProps extends RouteComponentProps, AuthInjectedProps {
  uid?: string;
}

const Profile: React.FC<ProfileProps> = ({ uid, user }) => {
  if (!uid) {
    navigate(`/app/${user.uid}`, { replace: true });
    return <div />;
  }
  const { data: applicantData, loading: applicantLoading, error: applicantError } = useQuery<
    ApplicantQuery
  >(APPLICANT, {
    variables: { id: uid },
    skip: user.role !== APPLICANT_ROLE
  });
  const { data: recruiterData, loading: recruiterLoading, error: recruiterError } = useQuery(
    RECRUITER_WITHOUT_COMPANY,
    {
      variables: { id: uid },
      skip: user.role !== RECRUITER_ROLE
    }
  );
  const loading = applicantLoading || recruiterLoading;
  const error = applicantError || recruiterError;

  return (
    <PrivateLayout maxWidth="md" disableGuttersMobile>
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
