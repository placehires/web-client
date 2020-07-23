import React, { useState } from "react";
import { Typography, Theme, Grid } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import BoxLayout from "../BoxLayout";
import ThemeImage from "../ThemeImage";
import HeaderWithActions from "../HeaderWithActions";
import UserIntroModal from "./UserIntroModal";
import UserAboutModal from "./UserAboutModal";
import AvatarIntro from "./AvatarIntro";
import withAuthentication, { AuthInjectedProps } from "../../hocs/withAuthentication";
import { APPLICANT_ROLE } from "../../utils/constants";
import { Applicant, Recruiter } from "../../generated/graphqlTypes";
import LocationOnIcon from "@material-ui/icons/LocationOn";
import SchoolIcon from "@material-ui/icons/School";

interface GeneralUserInfoProps extends AuthInjectedProps {
  info: (Applicant | Recruiter) & Pick<Applicant, "seeking">;
  isCurrentUser?: boolean;
}

const GeneralUserInfo: React.FC<GeneralUserInfoProps> = ({ user, isCurrentUser, info }) => {
  const { firstName, lastName, summary, avatarURL, backgroundURL, seeking, headline } = info;
  const classes = useStyles();
  const [openIntro, setOpenIntro] = useState(false);
  const [openAbout, setOpenAbout] = useState(false);

  return (
    <>
      <BoxLayout minHeight={55} withoutPadding>
        <Grid container>
          <ThemeImage imageLink={backgroundURL} />
          <Grid item sm={3}>
            <AvatarIntro
              avatarURL={avatarURL}
              setEditModal={isCurrentUser && setOpenIntro}
              seekingSwitch={user.role === APPLICANT_ROLE}
              seeking={seeking}
            />
          </Grid>
          <Grid item container sm={9} className={classes.wrapper}>
            <Grid item xs={12}>
              <Typography variant="h4" className={classes.title}>
                {`${firstName} ${lastName}`}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={4} className={classes.textWithIcon} color="secondary">
              <LocationOnIcon />
              <Typography> Toronto, Ontario</Typography>
            </Grid>
            <Grid item xs={12} sm={8} className={classes.textWithIcon} color="secondary">
              <SchoolIcon />
              <Typography> Seneca College </Typography>
            </Grid>

            <Grid item xs={12}>
              <Typography variant="h5">
                {/*3rd Year Student At Seneca */}
                {headline}
              </Typography>
            </Grid>
          </Grid>
          <UserIntroModal defaultValues={info} open={openIntro} setOpen={setOpenIntro} />
          {/*<Grid item sm={3} className={classes.editProfile}>*/}
          {/*  <HeaderWithActions*/}
          {/*  actions={isCurrentUser && ["edit"]}*/}
          {/*  actionHandlers={[() => setOpenAbout(true)]}*/}
          {/*  buttonType="edit profile"*/}
          {/*  />*/}
          {/*</Grid>*/}
        </Grid>
      </BoxLayout>
      <UserIntroModal defaultValues={info} open={openIntro} setOpen={setOpenIntro} />
      <BoxLayout>
        <HeaderWithActions
          title="About"
          actions={isCurrentUser && ["edit"]}
          actionHandlers={[() => setOpenAbout(true)]}
          buttonType="icon"
        />
        <Typography variant="subtitle1">{summary}</Typography>
      </BoxLayout>
      <UserAboutModal defaultValues={info} open={openAbout} setOpen={setOpenAbout} />
    </>
  );
};

export const useStyles = makeStyles((theme: Theme) => ({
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
  wrapper: {
    marginTop: theme.spacing(3)
  },
  textWithIcon: {
    display: "flex",
    flexWrap: "nowrap",
    whiteSpace: "nowrap",
    "& svg": {
      marginRight: theme.spacing(1)
    }
  }
}));

export default withAuthentication(GeneralUserInfo);
