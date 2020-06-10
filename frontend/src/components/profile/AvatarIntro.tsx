import React, { useRef, useState } from "react";
import { Avatar, IconButton, Switch } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import EditIcon from "@material-ui/icons/Edit";
import { handleImagePreview } from "../../utils/utils";
import { useMutation } from "@apollo/react-hooks";
import { UPDATE_SEEKING_STATUS } from "../../apollo/operations/applicantOperations";
import { alertSuccess } from "../../services/notificationService";
import {
  UpdateSeekingStatusMutation,
  UpdateSeekingStatusMutationVariables
} from "../../generated/graphqlTypes";

type AvatarIntroProps = {
  avatarURL: string;
  setAvatar?: (image: File) => void;
  variant?: "rounded" | "square"; // defaults to circle
  setEditModal?: (open: boolean) => void;
  seekingSwitch?: boolean;
  seeking?: boolean;
};

const AvatarIntro: React.FC<AvatarIntroProps> = ({
  avatarURL,
  setAvatar,
  variant,
  setEditModal,
  seeking,
  seekingSwitch
}) => {
  const classes = useStyles({ setAvatar, avatarURL });
  const [avatarPreview, setAvatarPreview] = useState(null);
  const avatarInput = useRef(null);
  const [updateSeeking] = useMutation<
    UpdateSeekingStatusMutation,
    UpdateSeekingStatusMutationVariables
  >(UPDATE_SEEKING_STATUS);

  const handleClick = () => setAvatar && avatarInput.current.click();

  const handleSeekingClick = e => {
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
        <Avatar
          src={avatarPreview ? avatarPreview : avatarURL}
          className={classes.avatar}
          variant={variant}
        />
      </IconButton>
      <input
        hidden
        ref={avatarInput}
        type="file"
        accept="image/*"
        onChange={e => handleImagePreview(e.target.files[0], setAvatar, setAvatarPreview)}
      />
      <div className={classes.actionArea}>
        {seekingSwitch && (
          <Switch
            className={classes.seekingSwitch}
            checked={seeking}
            onChange={handleSeekingClick}
          />
        )}
        {setEditModal && (
          <IconButton className={classes.editIcon} onClick={() => setEditModal(true)}>
            <EditIcon color="primary" />{" "}
          </IconButton>
        )}
      </div>
    </div>
  );
};

const useStyles = makeStyles<Theme, AvatarIntroProps>((theme: Theme) => ({
  header: {
    position: "relative",
    display: "flex",
    justifyContent: "center",
    height: 100
  },
  avatarWrapper: props => ({
    padding: 0,
    position: "relative",
    top: -120,
    height: 200,
    "&:hover": {
      opacity: props.setAvatar && 0.9
    }
  }),
  avatar: {
    width: 200,
    height: 200
  },
  seekingSwitch: {
    position: "relative"
  },
  actionArea: {
    position: "absolute",
    right: 15,
    top: theme.spacing(1)
  }
}));

export default AvatarIntro;
