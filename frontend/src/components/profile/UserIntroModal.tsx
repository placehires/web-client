import React, { useState } from "react";
import { useMutation } from "@apollo/react-hooks";
import { Grid, TextField } from "@material-ui/core";
import Dialog from "@material-ui/core/Dialog";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import { updateProfileImage } from "../../services/authService";
import ThemeImage from "../ThemeImage";
import { UPDATE_RECRUITER } from "../../apollo/operations/recruiterOperations";
import { UPDATE_INTRO } from "../../apollo/operations/applicantOperations";
import withAuthentication from "../../hocs/withAuthentication";
import { RECRUITER_ROLE } from "../../utils/constants";
import ModalActions from "../ModalActions";
import AvatarIntro from "./AvatarIntro";

type UserIntroModalProps = {
  defaultValues: any;
  open: boolean;
  setOpen: (open: boolean) => void;
  user: any;
};

const UserIntroModal: React.FC<UserIntroModalProps> = ({
  defaultValues,
  open,
  setOpen,
  user
}) => {
  const [firstName, setFirstName] = useState(defaultValues.firstName);
  const [lastName, setLastName] = useState(defaultValues.lastName);
  const [avatar, setAvatar] = useState(null);
  const [background, setBackground] = useState(null);
  const [loading, setLoading] = useState(false);
  const [updateRecruiter] = useMutation(UPDATE_RECRUITER);
  const [updateApplicant] = useMutation(UPDATE_INTRO);

  const handleClose = () => setOpen(false);

  const handleUpdate = async e => {
    e.preventDefault();
    setLoading(true);
    if (avatar) await updateProfileImage(avatar);
    const variables = {
      id: defaultValues.id,
      firstName,
      lastName,
      backgroundFile: background
    };
    if (user.role == RECRUITER_ROLE) await updateRecruiter({ variables });
    else await updateApplicant({ variables });
    setLoading(false);
    handleClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleUpdate}>
        <DialogTitle>Edit Intro</DialogTitle>
        <ThemeImage
          imageLink={defaultValues.backgroundURL}
          setImage={setBackground}
        />
        <AvatarIntro
          avatarURL={defaultValues.avatarURL}
          setAvatar={setAvatar}
        />
        <DialogContent>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                value={firstName}
                onChange={e => setFirstName(e.target.value)}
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
                onChange={e => setLastName(e.target.value)}
                variant="outlined"
                required
                fullWidth
                label="Last Name"
                name="lastName"
                autoComplete="family-name"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <ModalActions handleClose={handleClose} loading={loading} />
      </form>
    </Dialog>
  );
};

export default withAuthentication(UserIntroModal);
