import { Dialog, DialogContent, Grid, TextField } from "@material-ui/core";
import React, { FormEvent, useState } from "react";
import { useCreateIssueMutation } from "../../generated/graphqlTypes";
import withAuthentication, { AuthInjectedProps } from "../../hocs/withAuthentication";
import { alertSuccess } from "../../services/notificationService";
import DialogSaveDeleteActions from "../dialog/DialogSaveDeleteActions";
import DialogTitleWithClose from "../dialog/DialogTitleWithClose";

interface ReportIssueModalProps extends AuthInjectedProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const ReportIssueModal: React.FC<ReportIssueModalProps> = ({ open, setOpen, user }) => {
  const handleClose = () => setOpen(false);
  const [issue, setIssue] = useState(" ");

  const [createIssue, { loading }] = useCreateIssueMutation();

  const handleUpdate = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = issue;

    await createIssue({
      variables: {
        message
      }
    });
    alertSuccess("Issue submitted");

    handleClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <form onSubmit={handleUpdate}>
        <DialogTitleWithClose onClose={handleClose}>Report Issue</DialogTitleWithClose>
        <DialogContent dividers>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={12}>
              <TextField
                value={issue}
                onChange={(e) => setIssue(e.target.value)}
                variant="outlined"
                required
                fullWidth
                multiline
                rows={4}
                rowsMax={6}
                label="Report Issue"
                name="reportissue"
                inputProps={{ maxLength: 100 }}
              />
            </Grid>
          </Grid>
        </DialogContent>
        {<DialogSaveDeleteActions loadingSave={loading} />}
      </form>
    </Dialog>
  );
};

export default withAuthentication(ReportIssueModal);
