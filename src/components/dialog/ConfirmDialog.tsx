import { Button, Dialog, DialogActions, DialogContent } from "@material-ui/core";
import React from "react";
import DialogTitleWithClose from "./DialogTitleWithClose";

export type OptionalConfirmDialogProps = {
  title?: string; // Defaults to "Confirm to submit"
  text?: string; // Defaults to "Are you sure you want to do this?"
  confirmText?: string; // Defaults to "Yes"
};

export interface ConfirmDialogProps extends OptionalConfirmDialogProps {
  confirmAction: () => void;
  open: boolean;
  handleClose: () => void;
}

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  title = "Confirm to submit",
  text = "Are you sure you want to do this?",
  confirmText,
  confirmAction,
  open,
  handleClose
}) => {
  const handleConfirm = () => {
    confirmAction();
    handleClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="xs" style={{ zIndex: 1350 }}>
      <DialogTitleWithClose onClose={handleClose}>{title}</DialogTitleWithClose>
      <DialogContent dividers>{text}</DialogContent>
      <DialogActions>
        <Button onClick={handleClose} color="primary" variant="outlined">
          {confirmText ? "Cancel" : "No"}
        </Button>
        <Button onClick={handleConfirm} color="primary" variant="contained">
          {confirmText || "Yes"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmDialog;
