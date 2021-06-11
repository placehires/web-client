import { Dialog, DialogContent, DialogProps } from "@material-ui/core";
import React, { FormEvent } from "react";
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
};

/**
 * A custom dialog with (optional) save and delete buttons
 */
const ItemOperationDialog: React.FC<ItemOperationDialogProps> = ({
  children,
  onClose,
  open,
  title,
  onSave,
  onDelete,
  loadingSave,
  loadingDelete,
  maxWidth = "sm",
  saveText
}) => {
  const handleSaveSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSave();
  };

  const showDeleteConfirm = useConfirmDialog(onDelete, {
    title: "Delete experience",
    confirmText: "Delete"
  });

  return (
    <Dialog open={open} onClose={onClose} maxWidth={maxWidth} fullWidth>
      <form onSubmit={handleSaveSubmit}>
        <DialogTitleWithClose onClose={onClose}>{title}</DialogTitleWithClose>
        <DialogContent dividers>{children}</DialogContent>
        <DialogSaveDeleteActions
          loadingSave={loadingSave}
          onDelete={onDelete && showDeleteConfirm}
          loadingDelete={loadingDelete}
          saveText={saveText}
        />
      </form>
    </Dialog>
  );
};

export default ItemOperationDialog;
