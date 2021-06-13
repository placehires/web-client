import React from "react";
import { ConfirmDialogProps, OptionalConfirmDialogProps } from "../components/dialog/ConfirmDialog";

export type ConfirmFactoryFn = (
  onConfirm: ConfirmDialogProps["confirmAction"],
  options: OptionalConfirmDialogProps
) => () => void;

const ConfirmContext: React.Context<ConfirmFactoryFn> = React.createContext(null);

export default ConfirmContext;
