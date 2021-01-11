import { IconButton } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import EditIcon from "@material-ui/icons/Edit";
import React from "react";

type SectionWithHoverEditProps = {
  children: React.ReactNode;
  onIconClick: () => void;
};

const SectionWithHoverEdit: React.FC<SectionWithHoverEditProps> = ({ children, onIconClick }) => {
  const classes = useStyles();

  return (
    <div className={classes.wrapper}>
      <div className={classes.content}>{children}</div>

      <div className={classes.hoverIcon}>
        <IconButton onClick={onIconClick}>
          <EditIcon color="primary" />
        </IconButton>
      </div>
    </div>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  wrapper: {
    position: "relative",
    display: "flex",
    paddingBottom: theme.spacing(3),
    "&:hover": {
      "& $hoverIcon": {
        opacity: 1
      }
    }
  },
  content: {
    flex: 1
  },
  hoverIcon: {
    position: "relative",
    right: theme.spacing(-1),
    top: -12,
    opacity: 0
  }
}));

export default SectionWithHoverEdit;
