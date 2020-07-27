import React from "react";
import Typography from "@material-ui/core/Typography";
import { makeStyles } from "@material-ui/core/styles";
import { Theme, IconButton } from "@material-ui/core";
import EditIcon from "@material-ui/icons/Edit";
import AddCircleOutlineIcon from "@material-ui/icons/AddCircleOutline";
import { Button } from "@material-ui/core";

type ActionOptions = "edit" | "add";

type HeaderWithActionProps = {
  title: string;
  actions?: Array<ActionOptions>;
  actionHandlers?: Array<() => void>;
  buttonType: string;
};

const HeaderWithActions: React.FC<HeaderWithActionProps> = ({
  title,
  actions = [],
  actionHandlers = [],
  buttonType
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
            buttonType == "icon" ? (
              <IconButton onClick={actionHandlers[index]} key={index}>
                {action == "edit" ? (
                  <EditIcon color="primary" />
                ) : (
                  <AddCircleOutlineIcon color="primary" />
                )}
              </IconButton>
            ) : (
              <Button
                variant="outlined"
                color="secondary"
                onClick={actionHandlers[index]}
                key={index}
              >
                {" "}
                {buttonType}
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
