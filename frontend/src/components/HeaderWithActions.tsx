import React from "react";
import Typography from "@material-ui/core/Typography";
import { makeStyles } from "@material-ui/core/styles";
import { Theme, IconButton } from "@material-ui/core";
import EditIcon from "@material-ui/icons/Edit";
import AddIcon from "@material-ui/icons/Add";

type ActionOptions = "edit" | "add";

type HeaderWithActionProps = {
  title: string;
  actions?: Array<ActionOptions>;
  actionHandlers?: Array<() => void>;
};

const HeaderWithActions: React.FC<HeaderWithActionProps> = ({
  title,
  actions = [],
  actionHandlers = []
}) => {
  const classes = useStyles();

  return (
    <header className={classes.header}>
      <Typography variant="h5" className={classes.title}>
        {title}
      </Typography>
      {actions && (
        <div className={classes.actionArea}>
          {actions.map((action, index) => (
            <IconButton onClick={actionHandlers[index]} key={index}>
              {action == "edit" ? (
                <EditIcon color="primary" />
              ) : (
                <AddIcon color="primary" />
              )}
            </IconButton>
          ))}
        </div>
      )}
    </header>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  header: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    paddingBottom: theme.spacing(3)
  },
  title: {
    flexGrow: 1
  },
  actionArea: {
    position: "absolute",
    right: theme.spacing(-1)
  }
}));

export default HeaderWithActions;
