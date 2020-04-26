import React, { useRef, useState } from "react";
import { Avatar, IconButton, makeStyles, Theme } from "@material-ui/core";
import { handleImagePreview } from "../../utils/utils";
import EditIcon from "@material-ui/icons/Edit";

type AvatarIntroProps = {
  avatarURL: string;
  setAvatar?: (image: File) => void;
  variant?: "rounded" | "square"; // defaults to circle
  setEditModal?: (open: boolean) => void;
};

const AvatarIntro: React.FC<AvatarIntroProps> = ({
  avatarURL,
  setAvatar,
  variant,
  setEditModal
}) => {
  const classes = useStyles({ setAvatar, avatarURL });
  const [avatarPreview, setAvatarPreview] = useState(null);
  const avatarInput = useRef(null);

  const handleClick = () => setAvatar && avatarInput.current.click();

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
        onChange={e =>
          handleImagePreview(e.target.files[0], setAvatar, setAvatarPreview)
        }
      />
      {setEditModal && (
        <IconButton
          className={classes.editIcon}
          onClick={() => setEditModal(true)}
        >
          <EditIcon color="primary" />{" "}
        </IconButton>
      )}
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
  editIcon: {
    position: "absolute",
    right: 15,
    top: theme.spacing(1)
  }
}));

export default AvatarIntro;
