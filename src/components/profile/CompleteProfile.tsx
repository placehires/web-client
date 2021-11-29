import { makeStyles } from "@matchii-dev/react-component-library";
import DescriptionIcon from "@mui/icons-material/Description";
import PhotoLibraryIcon from "@mui/icons-material/PhotoLibrary";
import { Button, Grid, Hidden, Theme, Typography } from "@mui/material";
import useMediaQuery from "@mui/material/useMediaQuery";
import React, { useState } from "react";
import { Applicant, Recruiter } from "../../generated/graphqlTypes";
import withAuthentication, { AuthInjectedProps } from "../../hocs/withAuthentication";
import BoxLayout from "../BoxLayout";
import BorderLinearProgress from "../progress/BorderLinearProgress";

interface CompleteProfileProps extends AuthInjectedProps {
  info: Applicant | Recruiter;
}

const CompleteProfile: React.FC<CompleteProfileProps> = ({ user, info }) => {
  const { classes } = useStyles();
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
          buttonText="Upload a Picture"
        />
      )}

      {addJobDescriptionHidden || (
        <IncompleteSection
          icon={<DescriptionIcon fontSize="large" />}
          title="Complete your Experience Record"
          description="Write about your experience working in Bar Burrito"
          buttonText="Add job Description"
        />
      )}
    </BoxLayout>
  );
};

type IncompleteSectionProps = {
  icon: React.ReactNode;
  description: string;
  buttonText?: string;
  buttonAction?: () => void;
  title: string;
};

const IncompleteSection: React.FC<IncompleteSectionProps> = ({
  icon,
  description,
  buttonText,
  buttonAction = () => console.log("WA"),
  title
}) => {
  const { classes } = useStyles();
  const smDown = useMediaQuery((theme: Theme) => theme.breakpoints.down("md"));

  return (
    <Grid
      container
      className={classes.textWithIcon}
      alignItems="center"
      {...(smDown && { onClick: buttonAction })}
    >
      <Grid item>{icon}</Grid>
      <Grid item container direction="column">
        <Grid item>
          <Typography variant="subtitle1">
            <strong>{title}</strong>
          </Typography>
        </Grid>
        <Grid>
          <Typography variant="subtitle2"> {description}</Typography>
        </Grid>
      </Grid>
      <Hidden mdDown>
        <Grid item>
          <Button variant="outlined" onClick={buttonAction}>
            {buttonText}
          </Button>
        </Grid>
      </Hidden>
    </Grid>
  );
};

export const useStyles = makeStyles()((theme) => ({
  subtitle: {
    color: "grey"
  },
  spacing: {
    margin: theme.spacing(2, 0)
  },
  textWithIcon: {
    display: "flex",
    flexWrap: "nowrap",
    whiteSpace: "nowrap",
    "& svg": {
      marginRight: theme.spacing(1)
    },
    [theme.breakpoints.down("md")]: {
      cursor: "pointer"
    }
  }
}));

export default withAuthentication(CompleteProfile);
