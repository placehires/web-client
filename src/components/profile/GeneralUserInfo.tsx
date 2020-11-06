import { Grid, Theme, Typography } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import LocationOnIcon from "@material-ui/icons/LocationOn";
import React, { useState } from "react";

import { APPLICANT_ROLE } from "../../constants/general";
import { Applicant, Recruiter } from "../../generated/graphqlTypes";
import withAuthentication, { AuthInjectedProps } from "../../hocs/withAuthentication";
import BoxLayout from "../BoxLayout";
import HeaderWithActions from "../HeaderWithActions";
import AvatarIntro from "./AvatarIntro";
import UserAboutModal from "./UserAboutModal";
import UserIntroModal from "./UserIntroModal";

interface GeneralUserInfoProps extends AuthInjectedProps {
  info: (Applicant | Recruiter) & Pick<Applicant, "seeking">;
  isCurrentUser?: boolean;
}

const GeneralUserInfo: React.FC<GeneralUserInfoProps> = ({ user, isCurrentUser, info }) => {
  const { firstName, lastName, summary, avatarURL, backgroundURL, seeking, headline } = info;
  const classes = useStyles();
  const [openIntro, setOpenIntro] = useState(false);
  const [openAbout, setOpenAbout] = useState(false);
  const city = "Toronto, Ontario"; // mock data
  const school = "Seneca College"; // mock data

  return (
    <>
      <BoxLayout className={classes.container}>
        <AvatarIntro
          avatarURL={avatarURL}
          setEditModal={isCurrentUser && setOpenIntro}
          seekingSwitch={user.role === APPLICANT_ROLE}
          seeking={seeking}
        />
        <div className={classes.infoWrapper}>
          <Typography variant="h4" className={classes.title}>
            {`${firstName} ${lastName}`}
          </Typography>
          <Grid className={classes.textWithIcon}>
            <LocationOnIcon color="secondary" />
            <Typography> {city} </Typography>
          </Grid>
          <Grid item xs={12} className={classes.headline}>
            <Typography>{`${headline}`}</Typography>
          </Grid>
        </div>
        <UserIntroModal defaultValues={info} open={openIntro} setOpen={setOpenIntro} />
      </BoxLayout>
      <UserIntroModal defaultValues={info} open={openIntro} setOpen={setOpenIntro} />
      <BoxLayout>
        <HeaderWithActions
          title="About"
          actions={isCurrentUser && ["edit"]}
          actionHandlers={[() => setOpenAbout(true)]}
        />
        <Typography variant="subtitle1">{summary}</Typography>
      </BoxLayout>
      <UserAboutModal defaultValues={info} open={openAbout} setOpen={setOpenAbout} />
    </>
  );
};

export const useStyles = makeStyles((theme: Theme) => ({
  container: {
    display: "flex"
  },
  title: {
    // padding: theme.spacing(3)
  },
  editProfile: {
    height: 100,
    position: "relative",
    top: theme.spacing(3),
    right: theme.spacing(5)
  },
  summary: {
    padding: theme.spacing(3)
  },
  infoWrapper: {
    marginLeft: theme.spacing(3),
    marginTop: theme.spacing(3)
  },
  textWithIcon: {
    display: "flex",
    flexWrap: "nowrap",
    whiteSpace: "nowrap",
    "& svg": {
      marginRight: theme.spacing(1)
    }
  },
  headline: {
    paddingTop: theme.spacing(3)
  }
}));

export default withAuthentication(GeneralUserInfo);
