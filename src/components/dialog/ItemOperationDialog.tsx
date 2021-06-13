import { Dialog, DialogContent, DialogProps, Theme } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import React from "react";
import { useConfirmDialog } from "../../hooks/dialogHooks";
import DialogSaveDeleteActions from "./DialogSaveDeleteActions";
import DialogTitleWithClose from "./DialogTitleWithClose";

export type ItemOperationDialogProps = Pick<DialogProps, "open"> & {
  children: React.ReactNode;
  /**
   * Close callback
   */
  onClose: () => void;
  /**
   * Title of Dialog
   */
  title: string;
  /**
   * Save callback
   */
  onSave: () => void;
  /**
   * Delete callback
   */
  onDelete?: () => void;
  /**
   * Save loading indicator
   */
  loadingSave?: boolean;
  /**
   * Delete loading indicator
   */
  loadingDelete?: boolean;
  /**
   * Max width for dialog. Defaults to "sm"
   */
  maxWidth?: "xs" | "sm" | "md" | "lg" | "xl" | false;
  /**
   * Text for save button. Defaults to "Save"
   */
  saveText?: string;
  noPadding?: boolean;
  maxHeight?: string | number;
};

/**
 * A custom dialog with (optional) save and delete buttons.
 * Ref is forwarded to dialog content
 */
const ItemOperationDialog = React.forwardRef<unknown, ItemOperationDialogProps>(
  (
    {
      children,
      onClose,
      open,
      title,
      onSave,
      onDelete,
      loadingSave,
      loadingDelete,
      maxWidth = "sm",
      saveText,
      noPadding,
      maxHeight
    },
    ref
  ) => {
    const classes = useStyles({ maxHeight });

    const showDeleteConfirm = useConfirmDialog(onDelete, {
      title: "Delete experience",
      confirmText: "Delete"
    });

    return (
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth={maxWidth}
        fullWidth
        classes={{
          paperScrollPaper: classes.paperScrollPaper
        }}
      >
        <DialogTitleWithClose onClose={onClose}>{title}</DialogTitleWithClose>
        <DialogContent ref={ref} dividers style={noPadding && { padding: 0 }}>
          {children}
        </DialogContent>
        <DialogSaveDeleteActions
          loadingSave={loadingSave}
          onDelete={onDelete && showDeleteConfirm}
          loadingDelete={loadingDelete}
          saveText={saveText}
          onSave={onSave}
        />
      </Dialog>
    );
  }
);

const useStyles = makeStyles<Theme, { maxHeight: string | number }>(() => ({
  paperScrollPaper: (props) => ({
    maxHeight: props.maxHeight ? props.maxHeight : "calc(100% - 64px)"
  })
}));

export default ItemOperationDialog;
