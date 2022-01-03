import { makeStyles } from "@matchii-dev/react-component-library";
import { Add, EditOutlined } from "@mui/icons-material";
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
      <Typography
        variant="h4"
        color="primary"
        fontWeight={600}
        flexGrow={1}
        lineHeight={1}
        gutterBottom
      >
        {title}
      </Typography>
      {actions && (
        <div className={classes.actionArea}>
          {actions.map((action, index) =>
            action === "add" || action === "edit" ? (
              <IconButton
                onClick={actionHandlers[index]}
                key={index}
                size="small"
                sx={{ bgcolor: "secondary.main", ml: "0.5rem" }}
              >
                {action == "edit" ? (
                  <EditOutlined color="primary" fontSize="small" />
                ) : (
                  <Add color="primary" fontSize="small" />
                )}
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

const useStyles = makeStyles()(() => ({
  header: {
    position: "relative",
    display: "flex",
    marginBottom: "0.75rem"
  },
  actionArea: {
    position: "relative",
    right: -4,
    top: -4
  }
}));

export default HeaderWithActions;
