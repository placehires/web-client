import { ItemOperationsDialog } from "@matchii-dev/react-component-library";
import { TextField } from "@material-ui/core";
import React, { useState } from "react";
import { useCreateIssueMutation } from "../../generated/graphqlHooks";
import { alertSuccess } from "../../utils/popupUtils";

interface ReportIssueModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const ReportIssueModal: React.FC<ReportIssueModalProps> = ({ open, setOpen }) => {
  const [message, setMessage] = useState("");

  const [createIssue, { loading }] = useCreateIssueMutation();

  const handleClose = () => setOpen(false);

  const handleUpdate = async () => {
    await createIssue({
      variables: {
        message
      }
    });
    alertSuccess("Issue submitted");
    handleClose();
  };

  return (
    <ItemOperationsDialog
      open={open}
      onClose={handleClose}
      title="Report Issue"
      onSave={handleUpdate}
      loadingSave={loading}
      saveText="Submit"
    >
      <TextField
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        variant="outlined"
        required
        fullWidth
        multiline
        rows={4}
        rowsMax={6}
        label="Details"
        name="message"
      />
    </ItemOperationsDialog>
  );
};

export default ReportIssueModal;
