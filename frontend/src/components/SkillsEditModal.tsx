import React, { useEffect, useState } from "react";
import { ExecutionResult } from "graphql";
import Typography from "@material-ui/core/Typography";
import { IconButton, Theme } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import Dialog from "@material-ui/core/Dialog";
import DialogTitle from "@material-ui/core/DialogTitle";
import DeleteIcon from "@material-ui/icons/Delete";
import ModalActions from "./ModalActions";

type SkillsEditModalProps = {
  defaultSkills: string[];
  open: boolean;
  setOpen: (open: boolean) => void;
  onSave: (skills: string[]) => Promise<ExecutionResult<any>>;
  loading;
};

const SkillsEditModal: React.FC<SkillsEditModalProps> = ({
  defaultSkills,
  open,
  setOpen,
  onSave,
  loading
}) => {
  const [skills, setSkills] = useState(defaultSkills);
  const classes = useStyles();

  useEffect(() => setSkills(defaultSkills), [defaultSkills]);

  const handleClose = () => setOpen(false);

  //to reset the changes if not saved
  const handleCancel = () => {
    setOpen(false);
    setSkills(defaultSkills);
  };

  const handleUpdate = e => {
    e.preventDefault();
    onSave(skills).then(handleClose);
  };

  const handleDelete = index => {
    setSkills(skills.filter((v, i) => index !== i));
  };

  return (
    <Dialog open={open} onClose={handleCancel} maxWidth="sm" fullWidth>
      <form onSubmit={handleUpdate}>
        <DialogTitle>Edit Skills</DialogTitle>
        <div className={classes.skills}>
          {skills.map((skill, index) => (
            <SkillRow
              skill={skill}
              key={index}
              onDelete={() => handleDelete(index)}
            />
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

const SkillRow = ({ skill, onDelete }) => {
  const classes = useStyles();

  return (
    <div className={classes.skill}>
      <Typography variant="subtitle1" className={classes.title} color="primary">
        <strong>{skill}</strong>
      </Typography>
      <IconButton onClick={onDelete}>
        <DeleteIcon />
      </IconButton>
    </div>
  );
};

// @ts-ignore
const useStyles = makeStyles((theme: Theme) => ({
  skill: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    padding: theme.spacing(1, 3),
    borderTop: "1px solid rgba(0, 0, 0, 0.18)"
  },
  skills: {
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

export default SkillsEditModal;
