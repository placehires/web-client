import { Box, Dialog, DialogContent, Grid, TextField } from "@material-ui/core";
import React, { FormEvent, useState } from "react";
import { APPLICANT_ROLE } from "../../constants/general";
import {
  useUpdateApplicantIntroMutation,
  useUpdateRecruiterMutation
} from "../../generated/graphqlHooks";
import { Applicant, Recruiter } from "../../generated/graphqlTypes";
import withAuthentication, { AuthInjectedProps } from "../../hocs/withAuthentication";
import { updateProfileImage } from "../../services/authService";
import DialogSaveDeleteActions from "../dialog/DialogSaveDeleteActions";
import DialogTitleWithClose from "../dialog/DialogTitleWithClose";
import AvatarIntro from "./AvatarIntro";

interface UserIntroModalProps extends AuthInjectedProps {
  defaultValues: Applicant | Recruiter;
  open: boolean;
  setOpen: (open: boolean) => void;
}

const UserIntroModal: React.FC<UserIntroModalProps> = ({ defaultValues, open, setOpen, user }) => {
  const [firstName, setFirstName] = useState(defaultValues.firstName);
  const [lastName, setLastName] = useState(defaultValues.lastName);
  const [headline, setHeadline] = useState(defaultValues.headline);
  const [avatar, setAvatar] = useState<File>(null);
  const [background, setBackground] = useState<File>(null);
  const [updateRecruiter, { loading: loadingRecruiter }] = useUpdateRecruiterMutation();
  const [updateApplicant, { loading }] = useUpdateApplicantIntroMutation();
  const isApplicant = user.role == APPLICANT_ROLE;

  const handleClose = () => {
    setOpen(false);
    setFirstName(defaultValues.firstName);
    setLastName(defaultValues.lastName);
    setHeadline(defaultValues.headline);
  };

  const handleUpdate = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (avatar) await updateProfileImage(avatar);
    // TODO: id variable remove
    const variables = {
      backgroundFile: background,
      applicantRecruiterIntroInput: {
        firstName,
        lastName,
        headline: headline.replace(/\r?\n|\r/g, " ")
      }
    };
    if (isApplicant) await updateApplicant({ variables });
    else await updateRecruiter({ variables });
    handleClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleUpdate}>
        <DialogTitleWithClose onClose={handleClose}>Edit Intro</DialogTitleWithClose>
        {/*<ThemeImage imageLink={defaultValues.backgroundURL} setImage={setBackground} />*/}
        <Box mb={2}>
          <AvatarIntro avatarURL={defaultValues.avatarURL} setAvatar={setAvatar} />
        </Box>
        <DialogContent dividers>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                autoComplete="given-name"
                name="firstName"
                variant="outlined"
                required
                fullWidth
                label="First Name"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                variant="outlined"
                required
                fullWidth
                label="Last Name"
                name="lastName"
                autoComplete="family-name"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                variant="outlined"
                required
                fullWidth
                label="Head Line"
                name="headline"
                inputProps={{ maxLength: 100 }}
                multiline
                rows={2}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogSaveDeleteActions loadingSave={loading || loadingRecruiter} />
      </form>
    </Dialog>
  );
};

export default withAuthentication(UserIntroModal);
