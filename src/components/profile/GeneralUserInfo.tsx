import React, { useState } from "react";
import { APPLICANT_ROLE } from "../../constants/general";
import { Applicant, Recruiter } from "../../generated/graphqlTypes";
import { useUser } from "../../hooks/authHooks";
import { useModalState } from "../../hooks/dialogHooks";
import { useIndustryPositions } from "../../hooks/positionHooks";
import JobPreferencesModal from "./applicant/JobPreferencesModal";
import UserAboutModal from "./UserAboutModal";
import UserIntro from "./UserIntro";
import UserIntroModal from "./UserIntroModal";

interface GeneralUserInfoProps {
  info: Applicant | Recruiter;
  questionnaireResultProgress: number;
}

const GeneralUserInfo: React.FC<GeneralUserInfoProps> = ({ info, questionnaireResultProgress }) => {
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
      <UserIntro
        avatarURL={avatarURL}
        title={`${firstName} ${lastName}`}
        location={location}
        about={user.role === APPLICANT_ROLE ? summary : undefined}
        jobPreferences={"jobPreferences" in info && info.jobPreferences}
        positions={positionsData?.positions}
        email={info.email}
        questionnaireResultProgress={questionnaireResultProgress}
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
