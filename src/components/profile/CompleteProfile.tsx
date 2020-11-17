import { Button, Grid, Hidden, Theme, Typography } from "@material-ui/core";
import LinearProgress from "@material-ui/core/LinearProgress";
import { makeStyles, withStyles } from "@material-ui/core/styles";
import useMediaQuery from "@material-ui/core/useMediaQuery";
import DescriptionIcon from "@material-ui/icons/Description";
import PhotoLibraryIcon from "@material-ui/icons/PhotoLibrary";
import React, { useState } from "react";

import { Applicant, Recruiter } from "../../generated/graphqlTypes";
import withAuthentication, { AuthInjectedProps } from "../../hocs/withAuthentication";
import BoxLayout from "../BoxLayout";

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
  const classes = useStyles();
  const smDown = useMediaQuery((theme: Theme) => theme.breakpoints.down("sm"));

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
      <Hidden smDown>
        <Grid item>
          <Button variant="outlined" onClick={buttonAction}>
            {buttonText}
          </Button>
        </Grid>
      </Hidden>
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
    },
    [theme.breakpoints.down("sm")]: {
      cursor: "pointer"
    }
  }
}));

export default withAuthentication(CompleteProfile);
