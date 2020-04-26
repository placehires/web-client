import React, { useState } from "react";
import Typography from "@material-ui/core/Typography";
import { Theme } from "@material-ui/core";
import BoxLayout from "../BoxLayout";
import { makeStyles } from "@material-ui/core/styles";
import ThemeImage from "../ThemeImage";
import HeaderWithActions from "../HeaderWithActions";
import UserIntroModal from "./UserIntroModal";
import UserAboutModal from "./UserAboutModal";
import AvatarIntro from "./AvatarIntro";

type GeneralUserInfoProps = {
  info: any;
  isCurrentUser?: boolean;
};

const GeneralUserInfo: React.FC<GeneralUserInfoProps> = ({
  info,
  isCurrentUser
}) => {
  const { firstName, lastName, summary, avatarURL, backgroundURL } = info;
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

export default GeneralUserInfo;
