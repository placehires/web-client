import { Button, IconButton, Typography } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import { AddCircleOutline, Edit } from "@material-ui/icons";
import React from "react";

type ActionOptions = "edit" | "add" | string; // pass string to have a button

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
        <strong> {title} </strong>
      </Typography>
      {actions && (
        <div className={classes.actionArea}>
          {actions.map((action, index) =>
            action === "add" || action === "edit" ? (
              <IconButton onClick={actionHandlers[index]} key={index}>
                {action == "edit" ? <Edit color="primary" /> : <AddCircleOutline color="primary" />}
              </IconButton>
            ) : (
              <Button
                variant="outlined"
                color="secondary"
                onClick={actionHandlers[index]}
                key={index}
              >
                {action}
              </Button>
            )
          )}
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
    flex: 1
  },
  actionArea: {
    position: "relative",
    right: theme.spacing(-1)
  }
}));

export default HeaderWithActions;
