import { Dialog, DialogContent } from "@material-ui/core";
import React, { FormEvent } from "react";

import DialogSaveDeleteActions from "./DialogSaveDeleteActions";
import DialogTitleWithClose from "./DialogTitleWithClose";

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
  const handleSaveSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSave();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth={maxWidth} fullWidth>
      <form onSubmit={handleSaveSubmit}>
        <DialogTitleWithClose onClose={onClose}>{title}</DialogTitleWithClose>
        <DialogContent dividers>{children}</DialogContent>
        <DialogSaveDeleteActions
          loadingSave={loadingSave}
          onDelete={onDelete}
          loadingDelete={loadingDelete}
        />
      </form>
    </Dialog>
  );
};

export default ItemOperationDialog;
