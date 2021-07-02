import { Theme, Typography } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import React, { useState } from "react";
import { Applicant, Recruiter } from "../../generated/graphqlTypes";
import withAuthentication, { AuthInjectedProps } from "../../hocs/withAuthentication";
import BoxLayout from "../BoxLayout";
import HeaderWithActions from "../HeaderWithActions";
import AvatarIntro from "./AvatarIntro";
import UserAboutModal from "./UserAboutModal";
import UserIntroModal from "./UserIntroModal";

interface GeneralUserInfoProps extends AuthInjectedProps {
  info: Applicant | Recruiter;
  isCurrentUser?: boolean;
}

const GeneralUserInfo: React.FC<GeneralUserInfoProps> = ({ user, isCurrentUser, info }) => {
  const { firstName, lastName, summary, avatarURL, headline } = info;
  const classes = useStyles();
  const [openIntro, setOpenIntro] = useState(false);
  const [openAbout, setOpenAbout] = useState(false);
  const location = "Toronto, Ontario"; // TODO: LOCATION
  console.log(info);

  return (
    <>
      <BoxLayout>
        <AvatarIntro
          avatarURL={avatarURL}
          setEditModal={isCurrentUser && setOpenIntro}
          title={`${firstName} ${lastName}`}
          location={location}
          headline={headline}
          applicant={"jobPreferences" in info && info}
        />
      </BoxLayout>
      <UserIntroModal defaultValues={info} open={openIntro} setOpen={setOpenIntro} />
      <BoxLayout>
        <HeaderWithActions
          title="About"
          actions={isCurrentUser && ["edit"]}
          actionHandlers={[() => setOpenAbout(true)]}
        />
        <Typography variant="subtitle1" className={classes.summary}>
          {summary}
        </Typography>
      </BoxLayout>
      <UserAboutModal defaultValues={info} open={openAbout} setOpen={setOpenAbout} />
    </>
  );
};

export const useStyles = makeStyles((theme: Theme) => ({
  summary: {
    whiteSpace: "pre-line"
  }
}));

export default withAuthentication(GeneralUserInfo);
