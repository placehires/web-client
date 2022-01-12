import React, { useState } from "react";
import { Applicant, Recruiter } from "../../generated/graphqlTypes";
import BoxLayout from "../BoxLayout";
import AvatarIntro from "./AvatarIntro";
import UserAboutModal from "./UserAboutModal";
import UserIntroModal from "./UserIntroModal";

interface GeneralUserInfoProps {
  info: Applicant | Recruiter;
  isCurrentUser?: boolean;
  education?: any[];
}

const GeneralUserInfo: React.FC<GeneralUserInfoProps> = ({ isCurrentUser, info, education }) => {
  const { firstName, lastName, summary, avatarURL, headline } = info;
  const [openIntro, setOpenIntro] = useState(false);
  const [openAbout, setOpenAbout] = useState(false);
  const location = "Toronto, Ontario"; // TODO: LOCATION

  return (
    <BoxLayout
      withoutMargin
      sx={{
        position: "relative",
        zIndex: 1,
        ":after": {
          content: "''",
          position: "absolute",
          top: 0,
          left: 0,
          height: 115,
          width: "100%",
          bgcolor: "secondary.main",
          zIndex: -1
        }
      }}
    >
      <AvatarIntro
        avatarURL={avatarURL}
        setEditModal={isCurrentUser && setOpenIntro}
        setOpenAbout={isCurrentUser && setOpenAbout}
        title={`${firstName} ${lastName}`}
        location={location}
        headline={headline}
        applicant={"jobPreferences" in info && info}
        about={summary}
        education={education}
      />
      <UserIntroModal defaultValues={info} open={openIntro} setOpen={setOpenIntro} />
      <UserAboutModal defaultValues={info} open={openAbout} setOpen={setOpenAbout} />
    </BoxLayout>
  );
};

export default GeneralUserInfo;
