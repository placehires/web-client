import { TextField } from "@material-ui/core";
import React, { useState } from "react";
import { RECRUITER_ROLE } from "../../constants/general";
import {
  useUpdateApplicantIntroMutation,
  useUpdateRecruiterMutation
} from "../../generated/graphqlHooks";
import { Applicant, Recruiter } from "../../generated/graphqlTypes";
import withAuthentication, { AuthInjectedProps } from "../../hocs/withAuthentication";
import ItemOperationDialog from "../dialog/ItemOperationDialog";

interface UserAboutModalProps extends AuthInjectedProps {
  defaultValues: Applicant | Recruiter;
  open: boolean;
  setOpen: (open: boolean) => void;
}

const UserAboutModal: React.FC<UserAboutModalProps> = ({ defaultValues, open, setOpen, user }) => {
  const [summary, setSummary] = useState(defaultValues.summary || "");
  const [updateApplicant, { loading: aLoading }] = useUpdateApplicantIntroMutation();
  const [updateRecruiter, { loading: rLoading }] = useUpdateRecruiterMutation();
  const loading = aLoading || rLoading;
  const handleClose = () => setOpen(false);

  const handleUpdate = async () => {
    const variables = {
      applicantRecruiterIntroInput: {
        summary
      }
    };
    if (user.role == RECRUITER_ROLE) await updateRecruiter({ variables });
    else await updateApplicant({ variables });
    handleClose();
  };

  return (
    <ItemOperationDialog
      open={open}
      onClose={handleClose}
      title="Edit About"
      onSave={handleUpdate}
      loadingSave={loading}
    >
      <TextField
        value={summary}
        onChange={(e) => setSummary(e.target.value)}
        name="summary"
        variant="outlined"
        required
        fullWidth
        label="Summary"
        multiline
        rows={4}
      />
    </ItemOperationDialog>
  );
};

export default withAuthentication(UserAboutModal);
