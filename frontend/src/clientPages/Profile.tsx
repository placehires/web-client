import React from "react";
import { RouteComponentProps } from "@reach/router";
import withAuthentication from "../hocs/withAuthentication";
import ApplicantProfile from "../components/profile/applicant/ApplicantProfile";
import RecruiterProfile from "../components/profile/recruiter/RecruiterProfile";
import { navigate } from "gatsby";
import { useQuery } from "@apollo/react-hooks";
import { RECRUITER_WITHOUT_COMPANY } from "../apollo/operations/recruiterOperations";
import { APPLICANT } from "../apollo/operations/applicantOperations";
import LoadingComponent from "../components/LoadingComponent";
import NotFoundComponent from "../components/NotFoundComponent";

interface ProfileProps extends RouteComponentProps {
  uid?: string;
  user: any;
}

const Profile: React.FC<ProfileProps> = ({ uid, user }) => {
  if (!uid) {
    navigate(`/app/${user.uid}`);
    return <div />;
  }
  const {
    data: applicantData,
    loading: applicantLoading,
    error: applicantError
  } = useQuery(APPLICANT, {
    variables: { id: uid }
  });
  const {
    data: recruiterData,
    loading: recruiterLoading,
    error: recruiterError
  } = useQuery(RECRUITER_WITHOUT_COMPANY, {
    variables: { id: uid }
  });
  const loading = applicantLoading || recruiterLoading;
  const error = applicantError || recruiterError;

  return loading ? (
    <LoadingComponent />
  ) : error ? (
    <h1>Oops, something went wrong</h1>
  ) : applicantData.applicant ? (
    <ApplicantProfile
      uid={uid}
      user={user}
      applicant={applicantData.applicant}
    />
  ) : recruiterData.recruiter ? (
    <RecruiterProfile
      uid={uid}
      user={user}
      recruiter={recruiterData.recruiter}
    />
  ) : (
    <NotFoundComponent />
  );
};

export default withAuthentication(Profile);
