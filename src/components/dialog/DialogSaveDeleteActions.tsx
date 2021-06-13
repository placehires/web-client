import { Theme } from "@material-ui/core";
import DialogActions from "@material-ui/core/DialogActions";
import { makeStyles } from "@material-ui/core/styles";
import classNames from "classnames";
import React from "react";
import ExtendedButton from "../ExtendedButton";

type DialogSaveDeleteActionsProps = {
  className?: string;
  onDelete?: () => void;
  loadingSave?: boolean;
  loadingDelete?: boolean;
  saveText?: string;
  onSave?: () => void;
};

const DialogSaveDeleteActions: React.FC<DialogSaveDeleteActionsProps> = ({
  className = "",
  onDelete,
  loadingSave,
  loadingDelete,
  saveText = "Save",
  onSave
}) => {
  const classes = useStyles({ onDelete });

  return (
    <DialogActions className={classNames(classes.actions, className)}>
      {onDelete && (
        <ExtendedButton
          onClick={onDelete}
          variant="outlined"
          color="secondary"
          loading={loadingDelete}
        >
          Delete
        </ExtendedButton>
      )}
      <ExtendedButton
        loaderSize={25}
        variant="contained"
        color="primary"
        loading={loadingSave}
        onClick={onSave}
        type="submit"
      >
        {saveText}
      </ExtendedButton>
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
