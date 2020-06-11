import React, { useState } from "react";
import { useMutation } from "@apollo/react-hooks";
import { TextField } from "@material-ui/core";
import Dialog from "@material-ui/core/Dialog";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import ThemeImage from "../../ThemeImage";
import ModalActions from "../../ModalActions";
import { UPDATE_COMPANY } from "../../../apollo/operations/companyOperations";
import AvatarIntro from "../AvatarIntro";
import {
  Company,
  UpdateCompanyMutation,
  UpdateCompanyMutationVariables
} from "../../../generated/graphqlTypes";

type CompanyIntroModalProps = {
  defaultValues: Company;
  open: boolean;
  setOpen: (open: boolean) => void;
};

const CompanyIntroModal: React.FC<CompanyIntroModalProps> = ({ defaultValues, open, setOpen }) => {
  const [name, setName] = useState(defaultValues.name);
  const [avatar, setAvatar] = useState<File>(undefined);
  const [background, setBackground] = useState<File>(undefined);
  const [updateCompany, { loading }] = useMutation<
    UpdateCompanyMutation,
    UpdateCompanyMutationVariables
  >(UPDATE_COMPANY);

  const handleClose = () => setOpen(false);

  const handleUpdate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    updateCompany({
      variables: {
        id: defaultValues.id,
        name,
        avatarFile: avatar,
        backgroundFile: background
      }
    }).then(handleClose);
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleUpdate}>
        <DialogTitle>Edit Company Intro</DialogTitle>
        <ThemeImage imageLink={defaultValues.backgroundURL} setImage={setBackground} />
        <AvatarIntro avatarURL={defaultValues.avatarURL} setAvatar={setAvatar} variant="rounded" />
        <DialogContent>
          <TextField
            value={name}
            onChange={(e) => setName(e.target.value)}
            name="firstName"
            variant="outlined"
            required
            fullWidth
            label="Company Name"
          />
        </DialogContent>
        <ModalActions handleClose={handleClose} loading={loading} />
      </form>
    </Dialog>
  );
};

export default CompanyIntroModal;
