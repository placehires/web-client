import React from "react";
import GeneralUserInfo from "../GeneralUserInfo";
import CompanyProfile from "../company/CompanyProfile";

type RecruiterProfileProps = {
  uid: string;
  user: any;
  recruiter: any;
};

const RecruiterProfile: React.FC<RecruiterProfileProps> = ({
  uid,
  user,
  recruiter
}) => {
  const isCurrentUser = user.uid == uid;

  return (
    <>
      <GeneralUserInfo info={recruiter} isCurrentUser={isCurrentUser} />
      <CompanyProfile cid={recruiter.companyId} canModify={isCurrentUser} />
    </>
  );
};

export default RecruiterProfile;
