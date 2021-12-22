import { makeStyles } from "@matchii-dev/react-component-library";
import { Card } from "@mui/material";
import React, { useState } from "react";
import { Applicant, Recruiter } from "../../generated/graphqlTypes";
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
    <Card
      sx={{
        position: "relative",
        p: { sm: "1.5rem", xs: "1rem" },
        zIndex: 1,
        ":after": {
          content: "''",
          position: "absolute",
          top: 0,
          left: 0,
          height: 115,
          width: "100%",
          bgcolor: "primary.light",
          zIndex: -1
        }
      }}
    >
      <AvatarIntro
        avatarURL={avatarURL}
        setEditModal={isCurrentUser && setOpenIntro}
        title={`${firstName} ${lastName}`}
        location={location}
        headline={headline}
        applicant={"jobPreferences" in info && info}
        about={summary}
        education={education}
      />
      <UserIntroModal defaultValues={info} open={openIntro} setOpen={setOpenIntro} />
      <UserAboutModal defaultValues={info} open={openAbout} setOpen={setOpenAbout} />
      {/* <HeaderWithActions
        title="About"
        actions={isCurrentUser && ["edit"]}
        actionHandlers={[() => setOpenAbout(true)]}
      /> */}
      {/* <Typography variant="subtitle1" className={classes.summary}>
        {summary}dsfads
      </Typography> */}
    </Card>
  );
};

export const useStyles = makeStyles()(() => ({
  summary: {
    whiteSpace: "pre-line"
  }
}));

export default GeneralUserInfo;
