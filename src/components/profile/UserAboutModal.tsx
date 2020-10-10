import { useMutation } from "@apollo/react-hooks";
import { TextField } from "@material-ui/core";
import React, { useState } from "react";

import { UPDATE_APPLICANT_INTRO } from "../../apollo/operations/applicantOperations";
import { UPDATE_RECRUITER } from "../../apollo/operations/recruiterOperations";
import {
  UpdateApplicantIntroMutation,
  UpdateApplicantIntroMutationVariables,
  UpdateRecruiterMutation,
  UpdateRecruiterMutationVariables
} from "../../generated/graphqlTypes";
import withAuthentication, { AuthInjectedProps } from "../../hocs/withAuthentication";
import { RECRUITER_ROLE } from "../../utils/constants";
import ItemOperationDialog from "../ItemOperationDialog";

interface UserAboutModalProps extends AuthInjectedProps {
  defaultValues: any;
  open: boolean;
  setOpen: (open: boolean) => void;
}

const UserAboutModal: React.FC<UserAboutModalProps> = ({ defaultValues, open, setOpen, user }) => {
  const [summary, setSummary] = useState(defaultValues.summary || "");
  const [updateApplicant, { loading: aLoading }] = useMutation<
    UpdateApplicantIntroMutation,
    UpdateApplicantIntroMutationVariables
  >(UPDATE_APPLICANT_INTRO);
  const [updateRecruiter, { loading: rLoading }] = useMutation<
    UpdateRecruiterMutation,
    UpdateRecruiterMutationVariables
  >(UPDATE_RECRUITER);
  const loading = aLoading || rLoading;
  const handleClose = () => setOpen(false);

  const handleUpdate = async () => {
    const variables = {
      id: defaultValues.id,
      summary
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
