import React, { useEffect, useState } from "react";
import { ExecutionResult } from "graphql";
import Typography from "@material-ui/core/Typography";
import { IconButton, Theme } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import Dialog from "@material-ui/core/Dialog";
import DialogTitle from "@material-ui/core/DialogTitle";
import DeleteIcon from "@material-ui/icons/Delete";
import ModalActions from "../../ModalActions";
import { UpdateApplicantEducationMutation } from "../../../generated/graphqlTypes";

type EducationEditModalProps = {
  defaultEducation: any[];
  open: boolean;
  setOpen: (open: boolean) => void;
  onSave: (education: any[]) => Promise<ExecutionResult<UpdateApplicantEducationMutation>>;
  loading: boolean;
};

const EducationEditModal: React.FC<EducationEditModalProps> = ({
  defaultEducation,
  open,
  onSave,
  setOpen,
  loading
}) => {
  const [education, setEducation] = useState(defaultEducation);
  const classes = useStyles();

  useEffect(() => setEducation(defaultEducation), [defaultEducation]);

  const handleClose = () => setOpen(false);

  // to reset the changes if not saved
  const handleCancel = () => {
    setOpen(false);
    setEducation(defaultEducation);
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    onSave(education).then(handleClose);
  };

  const handleDelete = (index) => {
    setEducation(education.filter((v, i) => index !== i));
  };

  return (
    <Dialog open={open} onClose={handleCancel} maxWidth="sm" fullWidth>
      <form onSubmit={handleUpdate}>
        <DialogTitle>Edit Education</DialogTitle>
        <div className={classes.education}>
          {education.map((edu, index) => (
            <EducationRow education={edu} key={index} onDelete={() => handleDelete(index)} />
          ))}
        </div>
        <ModalActions
          customClass={classes.modalActions}
          handleClose={handleCancel}
          loading={loading}
        />
      </form>
    </Dialog>
  );
};

const EducationRow = ({ education, onDelete }) => {
  const classes = useStyles();

  return (
    <div className={classes.edu}>
      <Typography variant="subtitle1" className={classes.title} color="primary">
        <strong>{`${education.degree} from${education.institution}`}</strong>
      </Typography>
      <IconButton onClick={onDelete}>
        <DeleteIcon />
      </IconButton>
    </div>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  edu: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    padding: theme.spacing(1, 3),
    borderTop: "1px solid rgba(0, 0, 0, 0.18)"
  },
  education: {
    maxHeight: 550,
    overflowY: "overlay"
  },
  title: {
    flexGrow: 1
  },
  modalActions: {
    borderTop: "1px solid rgba(0, 0, 0, 0.18)",
    padding: theme.spacing(2, 3, 2)
  }
}));

export default EducationEditModal;
