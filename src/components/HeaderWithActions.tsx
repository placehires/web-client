import { makeStyles } from "@matchii-dev/react-component-library";
import { AddCircle, Edit } from "@mui/icons-material";
import { Button, IconButton, Typography } from "@mui/material";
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
  const { classes } = useStyles();

  return (
    <header className={classes.header}>
      <Typography variant="h5" className={classes.title}>
        {title}
      </Typography>
      {actions && (
        <div className={classes.actionArea}>
          {actions.map((action, index) =>
            action === "add" || action === "edit" ? (
              <IconButton onClick={actionHandlers[index]} key={index} size="large">
                {action == "edit" ? <Edit color="primary" /> : <AddCircle color="primary" />}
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

const useStyles = makeStyles()((theme) => ({
  header: {
    position: "relative",
    display: "flex"
  },
  title: {
    flex: 1,
    marginBottom: 20
  },
  actionArea: {
    position: "relative",
    right: theme.spacing(-1),
    top: -13
  }
}));

export default HeaderWithActions;
