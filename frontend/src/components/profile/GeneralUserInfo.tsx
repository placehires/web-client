import React, { useState } from "react";
import { Typography, Switch, Theme } from "@material-ui/core";
import BoxLayout from "../BoxLayout";
import { makeStyles } from "@material-ui/core/styles";
import ThemeImage from "../ThemeImage";
import HeaderWithActions from "../HeaderWithActions";
import UserIntroModal from "./UserIntroModal";
import UserAboutModal from "./UserAboutModal";
import AvatarIntro from "./AvatarIntro";
import withAuthentication from "../../hocs/withAuthentication";
import { APPLICANT_ROLE } from "../../utils/constants";

type GeneralUserInfoProps = {
  user: any;
  info: any;
  isCurrentUser?: boolean;
};

const GeneralUserInfo: React.FC<GeneralUserInfoProps> = ({
  user,
  info,
  isCurrentUser
}) => {
  const {
    firstName,
    lastName,
    summary,
    avatarURL,
    backgroundURL,
    seeking
  } = info;
  const classes = useStyles();
  const [openIntro, setOpenIntro] = useState(false);
  const [openAbout, setOpenAbout] = useState(false);

  return (
    <>
      <BoxLayout withoutPadding>
        <ThemeImage imageLink={backgroundURL} />
        <AvatarIntro
          avatarURL={avatarURL}
          setEditModal={isCurrentUser && setOpenIntro}
          seekingSwitch={user.role === APPLICANT_ROLE}
          seeking={seeking}
        />
        <Typography variant="h4" className={classes.title} align="center">
          {firstName + " " + lastName}
        </Typography>
      </BoxLayout>
      <UserIntroModal
        defaultValues={info}
        open={openIntro}
        setOpen={setOpenIntro}
      />
      <BoxLayout>
        <HeaderWithActions
          title="About"
          actions={isCurrentUser && ["edit"]}
          actionHandlers={[() => setOpenAbout(true)]}
        />
        <Typography variant="subtitle1">{summary}</Typography>
      </BoxLayout>
      <UserAboutModal
        defaultValues={info}
        open={openAbout}
        setOpen={setOpenAbout}
      />
    </>
  );
};

export const useStyles = makeStyles((theme: Theme) => ({
  title: {
    paddingBottom: theme.spacing(3)
  }
}));

export default withAuthentication(GeneralUserInfo);
