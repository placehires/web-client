import { useContext, useMemo, useState } from "react";
import { ConfirmDialogProps, OptionalConfirmDialogProps } from "../components/dialog/ConfirmDialog";
import ConfirmContext from "../contexts/ConfirmContext";

export const useModalState = (initialOpen = false) => {
  const [open, setOpen] = useState(initialOpen);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return [open, handleOpen, handleClose] as const;
};

export const useConfirmDialog = (
  onConfirm: ConfirmDialogProps["confirmAction"],
  options: OptionalConfirmDialogProps
) => {
  const confirmFactory = useContext(ConfirmContext);

  return useMemo(() => confirmFactory(onConfirm, options), [onConfirm, options]);
};
