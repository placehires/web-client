import React from "react";
import { Theme } from "@material-ui/core";
import Button from "@material-ui/core/Button";
import DialogActions from "@material-ui/core/DialogActions";
import { makeStyles } from "@material-ui/core/styles";
import LoadingButton from "./LoadingButton";

type ModalActionsProps = {
  handleClose: () => void;
  loading?: boolean;
  customClass?: any;
};

const ModalActions: React.FC<ModalActionsProps> = ({
  handleClose,
  loading,
  customClass
}) => {
  const classes = useStyles();

  return (
    <DialogActions className={customClass ? customClass : classes.actions}>
      <Button onClick={handleClose} color="primary">
        Cancel
      </Button>
      <LoadingButton
        loaderSize={25}
        type="submit"
        variant="contained"
        color="primary"
        loading={loading}
      >
        Save
      </LoadingButton>
    </DialogActions>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  actions: {
    padding: theme.spacing(2, 3, 2)
  }
}));

export default ModalActions;
