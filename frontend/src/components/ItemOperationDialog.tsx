import React from "react";
import { Dialog, DialogContent } from "@material-ui/core";
import DialogTitleWithClose from "./DialogTitleWithClose";
import DialogSaveDeleteActions from "./DialogSaveDeleteActions";

interface ItemOperationDialogProps {
  children: React.ReactNode;
  open: boolean;
  onClose: () => void;
  title: string;
  onSave: () => void;
  onDelete?: () => void;
  loadingSave?: boolean;
  loadingDelete?: boolean;
  maxWidth?: "xs" | "sm" | "md" | "lg" | "xl" | false; // default "xs"
}

const ItemOperationDialog: React.FC<ItemOperationDialogProps> = ({
  children,
  onClose,
  open,
  title,
  onSave,
  onDelete,
  loadingSave,
  loadingDelete,
  maxWidth = "sm"
}) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth={maxWidth} fullWidth>
      <DialogTitleWithClose onClose={onClose}>{title}</DialogTitleWithClose>
      <DialogContent dividers>{children}</DialogContent>
      <DialogSaveDeleteActions
        loadingSave={loadingSave}
        onSave={onSave}
        onDelete={onDelete}
        loadingDelete={loadingDelete}
      />
    </Dialog>
  );
};

export default ItemOperationDialog;
