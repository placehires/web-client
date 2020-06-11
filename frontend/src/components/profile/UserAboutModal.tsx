import React, { useState } from "react";
import { useMutation } from "@apollo/react-hooks";
import { TextField } from "@material-ui/core";
import Dialog from "@material-ui/core/Dialog";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import { UPDATE_RECRUITER } from "../../apollo/operations/recruiterOperations";
import ModalActions from "../ModalActions";
import { UPDATE_APPLICANT_INTRO } from "../../apollo/operations/applicantOperations";
import { RECRUITER_ROLE } from "../../utils/constants";
import withAuthentication, { AuthInjectedProps } from "../../hocs/withAuthentication";
import {
  UpdateApplicantIntroMutation,
  UpdateApplicantIntroMutationVariables,
  UpdateRecruiterMutation,
  UpdateRecruiterMutationVariables
} from "../../generated/graphqlTypes";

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

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const variables = {
      id: defaultValues.id,
      summary
    };
    if (user.role == RECRUITER_ROLE) await updateRecruiter({ variables });
    else await updateApplicant({ variables });
    handleClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleUpdate}>
        <DialogTitle>Edit About</DialogTitle>
        <DialogContent>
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
        </DialogContent>
        <ModalActions handleClose={handleClose} loading={loading} />
      </form>
    </Dialog>
  );
};

export default withAuthentication(UserAboutModal);
