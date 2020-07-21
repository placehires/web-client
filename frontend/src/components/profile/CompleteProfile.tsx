import React, { useState } from "react";
import { Typography, Theme, Box } from "@material-ui/core";
import { makeStyles, withStyles } from "@material-ui/core/styles";
import BoxLayout from "../BoxLayout";
import ThemeImage from "../ThemeImage";
import HeaderWithActions from "../HeaderWithActions";
import UserIntroModal from "./UserIntroModal";
import UserAboutModal from "./UserAboutModal";
import AvatarIntro from "./AvatarIntro";
import withAuthentication, { AuthInjectedProps } from "../../hocs/withAuthentication";
import { APPLICANT_ROLE } from "../../utils/constants";
import { Applicant, Recruiter } from "../../generated/graphqlTypes";
import { Grid, Button, Container} from '@material-ui/core';
import LinearProgress from '@material-ui/core/LinearProgress';
import PhotoLibraryIcon from '@material-ui/icons/PhotoLibrary';
import DescriptionIcon from '@material-ui/icons/Description';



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
          <Typography variant="subtitle2" className={classes.subtitle}> Help recruiter get to know you better by completing your profile details </Typography>
          <BorderLinearProgress variant="determinate" value={50} className={classes.spacing}/>
          
          {addProfilePicHidden ? null : <IncompleteSection 
            icon = {<PhotoLibraryIcon fontSize = "large"/>}
            title = "Set a profile picture"
            description = "Your photo will help recruiters recognize you"
            button = {
              <Button variant="outlined"> Upload a Picture </Button>
            }
          />}

          {addJobDescriptionHidden ? null : <IncompleteSection 
            icon = {<DescriptionIcon fontSize = "large"/>}
            title = "Complete your Experience Record"
            description = "Write about your experience working in Bar Burrito"
            button = {
              <Button variant="outlined"> Add job Description </Button>
            }
          />} 
      </BoxLayout>
  );
};

type IncomplelteSectionProps = {
    icon: React.ReactNode;
    description: string;
    button?: React.ReactNode;
    title: string;
  };
  
const IncompleteSection: React.FC<IncomplelteSectionProps> = ({ icon, description, button, title}) => {
    const classes = useStyles();
    return (
        <Grid container className={classes.textWithIcon} alignItems="center">
            <Grid item >
                {icon}
            </Grid>
            <Grid item container direction="column">
                <Grid item >
                <Typography variant="subtitle1"> <strong> {title} </strong></Typography>
                </Grid>
                <Grid>
                <Typography variant="subtitle2"> {description}</Typography>
                </Grid>
            </Grid>
            <Grid item>
                {button}
            </Grid>
        </Grid>
    );
};

const BorderLinearProgress = withStyles((theme) => ({
    root: {
      height: 10,
      borderRadius: 7,
    },
    colorPrimary: {
      backgroundColor: theme.palette.grey[theme.palette.type === 'light' ? 200 : 700],
    },
    bar: {
      borderRadius: 7,
      backgroundColor: "primary",
    },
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
