import { makeStyles } from "@matchii-dev/react-component-library";
import EditIcon from "@mui/icons-material/Edit";
import { IconButton } from "@mui/material";
import React from "react";

type SectionWithHoverEditProps = {
  children: React.ReactNode;
  onIconClick: () => void;
  hideEdit?: boolean;
};

const SectionWithHoverEdit: React.FC<SectionWithHoverEditProps> = ({
  children,
  onIconClick,
  hideEdit
}) => {
  const { classes } = useStyles();

  return (
    <div className={classes.wrapper}>
      <div className={classes.content}>{children}</div>

      {!hideEdit && (
        <div className={classes.hoverIcon}>
          <IconButton onClick={onIconClick} size="large">
            <EditIcon color="primary" />
          </IconButton>
        </div>
      )}
    </div>
  );
};

const useStyles = makeStyles()((theme, _, createRef) => {
  const hoverIcon = {
    ref: createRef(),
    position: "relative",
    right: theme.spacing(-1),
    top: -12,
    opacity: 0
  } as const;

  return {
    wrapper: {
      position: "relative",
      display: "flex",
      "&:hover": {
        [`& .${hoverIcon.ref}`]: {
          opacity: 1
        }
      }
    },
    content: {
      flex: 1
    },
    hoverIcon
  };
});

export default SectionWithHoverEdit;
