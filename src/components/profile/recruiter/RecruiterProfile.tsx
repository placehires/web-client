import React from "react";
import GeneralUserInfo from "../GeneralUserInfo";
import CompanyProfile from "../company/CompanyProfile";
import { AuthUser } from "../../../contexts/AuthUserContext";
import { Recruiter } from "../../../generated/graphqlTypes";

type RecruiterProfileProps = {
  uid: string;
  user: AuthUser;
  recruiter: Recruiter;
};

const RecruiterProfile: React.FC<RecruiterProfileProps> = ({ uid, user, recruiter }) => {
  const isCurrentUser = user.uid == uid;

  return (
    <>
      <GeneralUserInfo info={recruiter} isCurrentUser={isCurrentUser} />
      <CompanyProfile cid={recruiter.companyId} canModify={isCurrentUser} />
    </>
  );
};

export default RecruiterProfile;
