import { useQuery } from "@apollo/react-hooks";
import { Theme, makeStyles } from "@material-ui/core/styles";
import { RouteComponentProps } from "@reach/router";
import { navigate } from "gatsby";
import React from "react";

import { APPLICANT } from "../apollo/operations/applicantOperations";
import { RECRUITER_WITHOUT_COMPANY } from "../apollo/operations/recruiterOperations";
import LayoutStyle from "../components/LayoutStyle";
import LoadingComponent from "../components/LoadingComponent";
import NotFoundComponent from "../components/NotFoundComponent";
import ApplicantProfile from "../components/profile/applicant/ApplicantProfile";
import RecruiterProfile from "../components/profile/recruiter/RecruiterProfile";
import { ApplicantQuery } from "../generated/graphqlTypes";
import withAuthentication, { AuthInjectedProps } from "../hocs/withAuthentication";

interface ProfileProps extends RouteComponentProps, AuthInjectedProps {
  uid?: string;
}

const Profile: React.FC<ProfileProps> = ({ uid, user }) => {
  if (!uid) {
    navigate(`/app/${user.uid}`, { replace: true });
    return <div />;
  }
  const classes = useStyles();
  const { data: applicantData, loading: applicantLoading, error: applicantError } = useQuery<
    ApplicantQuery
  >(APPLICANT, {
    variables: { id: uid }
  });
  const { data: recruiterData, loading: recruiterLoading, error: recruiterError } = useQuery(
    RECRUITER_WITHOUT_COMPANY,
    {
      variables: { id: uid }
    }
  );
  const loading = applicantLoading || recruiterLoading;
  const error = applicantError || recruiterError;
  if (loading) return <LoadingComponent />;
  if (error) return <h1>Oops, something went wrong</h1>;

  return (
    <>
      <LayoutStyle bodyClassName={classes.layout} />
      {applicantData.applicant ? (
        <ApplicantProfile uid={uid} user={user} applicant={applicantData.applicant} />
      ) : recruiterData.recruiter ? (
        <RecruiterProfile uid={uid} user={user} recruiter={recruiterData.recruiter} />
      ) : (
        <NotFoundComponent />
      )}
    </>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  layout: {
    [theme.breakpoints.down("sm")]: {
      padding: 0
    }
  }
}));

export default withAuthentication(Profile);
