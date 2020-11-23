import { Grid } from "@material-ui/core";
import React, { useState } from "react";

import { useUpdateApplicantResumeMutation } from "../../generated/graphqlTypes";
import withAuthentication, { AuthInjectedProps } from "../../hocs/withAuthentication";
import ItemOperationDialog from "../dialog/ItemOperationDialog";

interface UserAboutModalProps extends AuthInjectedProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const UserAboutModal: React.FC<UserAboutModalProps> = ({ open, setOpen, user }) => {
  const [resumeFile, setResumeFile] = useState(null as File);
  const [updateApplicant, { loading }] = useUpdateApplicantResumeMutation({
    variables: { id: user.uid, resumeFile }
  });
  const handleClose = () => setOpen(false);

  const handleUpdate = async () => {
    updateApplicant().then(handleClose);
  };

  return (
    <ItemOperationDialog
      open={open}
      onClose={handleClose}
      title="Upload Resume"
      onSave={handleUpdate}
      loadingSave={loading}
    >
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <input
            required
            type="file"
            accept="application/pdf"
            onChange={(e) => setResumeFile(e.target.files[0])}
          />
        </Grid>
      </Grid>
    </ItemOperationDialog>
  );
};

export default withAuthentication(UserAboutModal);
