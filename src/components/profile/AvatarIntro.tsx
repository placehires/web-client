import { useMutation } from "@apollo/client";
import { Avatar, Button, Grid, IconButton, Typography } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import useMediaQuery from "@material-ui/core/useMediaQuery/useMediaQuery";
import { Edit } from "@material-ui/icons";
import LocationOnIcon from "@material-ui/icons/LocationOn";
import React, { useRef, useState } from "react";

import { UPDATE_SEEKING_STATUS } from "../../apollo/operations/applicantOperations";
import {
  UpdateSeekingStatusMutation,
  UpdateSeekingStatusMutationVariables
} from "../../generated/graphqlTypes";
import { alertSuccess } from "../../services/notificationService";
import { handleImagePreview } from "../../utils/utils";

type AvatarIntroProps = {
  avatarURL: string;
  setAvatar?: (image: File) => void;
  variant?: "rounded" | "square"; // defaults to circle
  setEditModal?: (open: boolean) => void;
  seekingSwitch?: boolean;
  seeking?: boolean;
  title?: string;
  location?: string;
  headline?: string;
};

const AvatarIntro: React.FC<AvatarIntroProps> = ({
  avatarURL,
  setAvatar,
  variant,
  setEditModal,
  seeking,
  seekingSwitch,
  title,
  location,
  headline
}) => {
  const classes = useStyles({ setAvatar, avatarURL });
  const xsScreen = useMediaQuery((theme: Theme) => theme.breakpoints.down("xs"));
  const [avatarPreview, setAvatarPreview] = useState(null);
  const avatarInput = useRef(null);
  const [updateSeeking] = useMutation<
    UpdateSeekingStatusMutation,
    UpdateSeekingStatusMutationVariables
  >(UPDATE_SEEKING_STATUS);

  const handleClick = () => setAvatar && avatarInput.current.click();

  const handleSeekingClick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    updateSeeking({ variables: { seeking: checked } }).then(() =>
      checked
        ? alertSuccess("You are now seeking for jobs!")
        : alertSuccess("You are no longer seeking for jobs")
    );
  };

  return (
    <div className={classes.header}>
      <IconButton className={classes.avatarWrapper} onClick={handleClick}>
        <Avatar src={avatarPreview || avatarURL} className={classes.avatar} variant={variant} />
      </IconButton>
      <input
        hidden
        ref={avatarInput}
        type="file"
        accept="image/*"
        onChange={(e) => handleImagePreview(e.target.files[0], setAvatar, setAvatarPreview)}
      />
      {setEditModal && (
        <>
          <div className={classes.infoWrapper}>
            <Typography variant="h4" className={classes.title}>
              {title}
            </Typography>
            <Grid className={classes.textWithIcon}>
              <LocationOnIcon color="secondary" />
              <Typography> {location} </Typography>
            </Grid>
            <Grid item xs={12} className={classes.headline}>
              <Typography>{`${headline || ""}`}</Typography>
            </Grid>
          </div>

          <div className={classes.actionArea}>
            {xsScreen ? (
              <IconButton onClick={() => setEditModal(true)} className={classes.editIcon}>
                <Edit color="primary" />
              </IconButton>
            ) : (
              <Button
                variant="outlined"
                color="primary"
                onClick={() => setEditModal(true)}
                className={classes.editButton}
              >
                Edit Profile
              </Button>
            )}
          </div>
        </>
      )}
    </div>
  );
};

const useStyles = makeStyles<Theme, Partial<AvatarIntroProps>>((theme: Theme) => ({
  header: {
    position: "relative",
    display: "flex",
    width: "100%",
    justifyContent: "center"
  },
  avatarWrapper: (props) => ({
    padding: 0,
    position: "relative",
    "&:hover": {
      opacity: props.setAvatar && 0.9
    }
  }),
  avatar: {
    width: 150,
    height: 150
  },
  seekingSwitch: {
    position: "relative"
  },
  infoWrapper: {
    flex: 1,
    marginLeft: theme.spacing(1),
    marginTop: theme.spacing(2),
    [theme.breakpoints.only("sm")]: {
      marginLeft: theme.spacing(2)
    },
    [theme.breakpoints.up("md")]: {
      marginLeft: theme.spacing(3)
    }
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
    paddingTop: theme.spacing(2)
  },
  actionArea: {
    marginTop: theme.spacing(2)
  },
  editIcon: {
    marginRight: theme.spacing(-1)
  },
  editButton: {
    height: 40,
    width: 150
  }
}));

export default AvatarIntro;
