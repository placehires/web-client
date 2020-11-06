import { Box, Hidden, Theme, Typography } from "@material-ui/core";
import { Button, Container, Grid } from "@material-ui/core";
import LinearProgress from "@material-ui/core/LinearProgress";
import { makeStyles, withStyles } from "@material-ui/core/styles";
import DescriptionIcon from "@material-ui/icons/Description";
import PhotoLibraryIcon from "@material-ui/icons/PhotoLibrary";
import React, { useCallback, useState } from "react";

import { APPLICANT_ROLE } from "../../constants/general";
import { Applicant, Recruiter } from "../../generated/graphqlTypes";
import withAuthentication, { AuthInjectedProps } from "../../hocs/withAuthentication";
import BoxLayout from "../BoxLayout";
import HeaderWithActions from "../HeaderWithActions";
import ThemeImage from "../ThemeImage";
import AvatarIntro from "./AvatarIntro";
import UserAboutModal from "./UserAboutModal";
import UserIntroModal from "./UserIntroModal";

interface CompleteProfileProps extends AuthInjectedProps {
  info: (Applicant | Recruiter) & Pick<Applicant, "seeking">;
  isCurrentUser?: boolean;
}

const CompleteProfile: React.FC<CompleteProfileProps> = ({ user, isCurrentUser, info }) => {
  const classes = useStyles();
  const [addProfilePicHidden, setAddProfilePicHidden] = useState(false);
  const [addJobDescriptionHidden, setJobDescriptionHidden] = useState(false);

  return (
    <BoxLayout>
      <Typography variant="h5">Complete Your Profile</Typography>
      <Typography variant="subtitle2" className={classes.subtitle}>
        Help recruiter get to know you better by completing your profile details
      </Typography>
      {/* TODO: the value should be dynamic*/}
      <BorderLinearProgress variant="determinate" value={50} className={classes.spacing} />

      {addProfilePicHidden || (
        <IncompleteSection
          icon={<PhotoLibraryIcon fontSize="large" />}
          title="Set a profile picture"
          description="Your photo will help recruiters recognize you"
          button={<Button variant="outlined"> Upload a Picture </Button>}
        />
      )}

      {addJobDescriptionHidden || (
        <IncompleteSection
          icon={<DescriptionIcon fontSize="large" />}
          title="Complete your Experience Record"
          description="Write about your experience working in Bar Burrito"
          button={<Button variant="outlined"> Add job Description </Button>}
        />
      )}
    </BoxLayout>
  );
};

type IncompleteSectionProps = {
  icon: React.ReactNode;
  description: string;
  button?: React.ReactNode;
  title: string;
};

const IncompleteSection: React.FC<IncompleteSectionProps> = ({
  icon,
  description,
  button,
  title
}) => {
  const classes = useStyles();
  return (
    <Grid container className={classes.textWithIcon} alignItems="center">
      <Grid item>{icon}</Grid>
      <Grid item container direction="column">
        <Grid item>
          <Typography variant="subtitle1">
            <strong>{title}</strong>
          </Typography>
        </Grid>
        <Grid>
          <Hidden xsDown>
            <Typography variant="subtitle2"> {description}</Typography>
          </Hidden>
        </Grid>
      </Grid>
      <Grid item>{button}</Grid>
    </Grid>
  );
};

const BorderLinearProgress = withStyles((theme) => ({
  root: {
    height: 10,
    borderRadius: 7
  },
  colorPrimary: {
    backgroundColor: theme.palette.grey[theme.palette.type === "light" ? 200 : 700]
  },
  bar: {
    borderRadius: 7,
    backgroundColor: "primary"
  }
}))(LinearProgress);

export const useStyles = makeStyles((theme: Theme) => ({
  subtitle: {
    color: "grey"
  },
  spacing: {
    margin: theme.spacing(2)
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

export default withAuthentication(CompleteProfile);
