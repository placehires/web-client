import React, { useState } from "react";
import { APPLICANT_ROLE } from "../../constants/general";
import { Applicant, Recruiter } from "../../generated/graphqlTypes";
import { useUser } from "../../hooks/authHooks";
import { useModalState } from "../../hooks/dialogHooks";
import { useIndustryPositions } from "../../hooks/positionHooks";
import JobPreferencesModal from "./applicant/JobPreferencesModal";
import AvatarIntro from "./AvatarIntro";
import UserAboutModal from "./UserAboutModal";
import UserIntroModal from "./UserIntroModal";

interface GeneralUserInfoProps {
  info: Applicant | Recruiter;
  isCurrentUser?: boolean;
}

const GeneralUserInfo: React.FC<GeneralUserInfoProps> = ({ info }) => {
  const { firstName, lastName, summary, avatarURL } = info;
  const user = useUser();
  const [openIntro, setOpenIntro] = useState(false);
  const [openAbout, setOpenAbout] = useState(false);
  const [jobPrefOpen, openJobPref, closeJobPref] = useModalState();
  const { data: positionsData, loading: loadingPositions } = useIndustryPositions(
    info.industryId,
    !("jobPreferences" in info && info.jobPreferences?.seeking)
  );
  const location = "Toronto, Ontario"; // TODO: LOCATION
  const modalIntroProps =
    user.uid === info._id ? { setEditModal: setOpenIntro, setOpenAbout, openJobPref } : {};

  return (
    <>
      <AvatarIntro
        avatarURL={avatarURL}
        title={`${firstName} ${lastName}`}
        location={location}
        about={user.role === APPLICANT_ROLE ? summary : undefined}
        jobPreferences={"jobPreferences" in info && info.jobPreferences}
        positions={positionsData?.positions}
        email={info.email}
        {...modalIntroProps}
      />
      <UserIntroModal defaultValues={info} open={openIntro} setOpen={setOpenIntro} />
      <UserAboutModal defaultValues={info} open={openAbout} setOpen={setOpenAbout} />
      <JobPreferencesModal
        defaultJobPreferences={"jobPreferences" in info && info.jobPreferences}
        open={jobPrefOpen}
        onClose={closeJobPref}
        positions={positionsData?.positions}
        loadingPositions={loadingPositions}
      />
    </>
  );
};

export default GeneralUserInfo;
