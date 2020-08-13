import React from "react";
import { Theme } from "@material-ui/core";
import DialogActions from "@material-ui/core/DialogActions";
import { makeStyles } from "@material-ui/core/styles";
import LoadingButton from "./LoadingButton";
import classNames from "classnames";

type DialogSaveDeleteActionsProps = {
  className?: string;
  onSave: () => void;
  onDelete?: () => void;
  loadingSave?: boolean;
  loadingDelete?: boolean;
};

const DialogSaveDeleteActions: React.FC<DialogSaveDeleteActionsProps> = ({
  className = "",
  onSave,
  onDelete,
  loadingSave,
  loadingDelete
}) => {
  const classes = useStyles({ onDelete });

  return (
    <DialogActions className={classNames(classes.actions, className)}>
      {onDelete && (
        <LoadingButton
          onClick={onDelete}
          variant="outlined"
          color="secondary"
          loading={loadingDelete}
        >
          Delete
        </LoadingButton>
      )}
      <LoadingButton
        loaderSize={25}
        variant="contained"
        color="primary"
        loading={loadingSave}
        onClick={onSave}
      >
        Save
      </LoadingButton>
    </DialogActions>
  );
};

const useStyles = makeStyles<Theme, Partial<DialogSaveDeleteActionsProps>>((theme: Theme) => ({
  actions: ({ onDelete }) => ({
    padding: theme.spacing(2, 3),
    justifyContent: onDelete ? "space-between" : "flex-end"
  })
}));

export default DialogSaveDeleteActions;
