import { RouteComponentProps } from "@reach/router";
import React, { useMemo, useState } from "react";
import ConfirmDialog, {
  ConfirmDialogProps,
  OptionalConfirmDialogProps
} from "../../../components/dialog/ConfirmDialog";
import ConfirmContext, { ConfirmFactoryFn } from "../../../contexts/ConfirmContext";
import { useModalState } from "../../../hooks/dialogHooks";

const withConfirmDialogProvider = <P extends RouteComponentProps>(
  WrappedComponent: React.ComponentType<P>
) => {
  return (props: P) => {
    const [open, handleOpen, handleClose] = useModalState();
    const [dialogProps, setDialogProps] = useState(
      {} as Omit<ConfirmDialogProps, "open" | "handleClose">
    );
    const confirmFactory: ConfirmFactoryFn = (
      onConfirm: ConfirmDialogProps["confirmAction"],
      options: OptionalConfirmDialogProps
    ) => {
      return () => {
        setDialogProps({
          ...options,
          confirmAction: onConfirm
        });
        handleOpen();
      };
    };

    const memoizedWrapped = useMemo(() => <WrappedComponent {...props} />, [props]);

    return (
      <ConfirmContext.Provider value={confirmFactory}>
        <ConfirmDialog {...dialogProps} open={open} handleClose={handleClose} />
        {memoizedWrapped}
      </ConfirmContext.Provider>
    );
  };
};

export default withConfirmDialogProvider;
