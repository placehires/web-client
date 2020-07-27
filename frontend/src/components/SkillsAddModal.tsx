import React, { useState } from "react";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { ExecutionResult } from "graphql";
import Dialog from "@material-ui/core/Dialog";
import DialogTitle from "@material-ui/core/DialogTitle";
import TextField from "@material-ui/core/TextField";
import DialogContent from "@material-ui/core/DialogContent";
import Box from "@material-ui/core/Box";
import ModalActions from "./ModalActions";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { SKILL_MAPPING } from "../utils/constants";

type SkillsAddModalProps = {
  existingSkills: string[];
  open: boolean;
  setOpen: (open: boolean) => void;
  onSave: (skills: string[]) => Promise<ExecutionResult<any>>;
  loading: boolean;
};

const SkillsAddModal: React.FC<SkillsAddModalProps> = ({
  existingSkills,
  open,
  setOpen,
  onSave,
  loading
}) => {
  const [skill, setSkill] = useState("");
  const [addedSkills, setAddedSkills] = useState([]);
  const classes = useStyles();
  const skills = Object.keys(SKILL_MAPPING);

  console.log(skills);

  const handleClose = () => {
    setOpen(false);
  };

  const handleAddSkill = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.keyCode === 13) {
      e.preventDefault();
      if (skill && !addedSkills.includes(skill)) {
        setAddedSkills([...addedSkills, skill]);
      }
      setSkill("");
    }
  };

  const handleUpdate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSave([...existingSkills, ...addedSkills]).then(() => {
      setAddedSkills([]);
      handleClose();
    });
  };

  const handleDelete = (index: number) => {
    setAddedSkills(addedSkills.filter((v, i) => index !== i));
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleUpdate}>
        <DialogTitle>Add Skills</DialogTitle>
        <DialogContent>
          {/*// TODO: Auto Complete for skills that have space BUG*/}
          <Autocomplete
            renderInput={(params) => (
              <TextField
                {...params}
                label="Skill"
                value={skill}
                onChange={(e) => setSkill(e.target.value)}
                margin="normal"
                variant="outlined"
                onKeyDown={handleAddSkill}
                fullWidth
                InputProps={{ ...params.InputProps, type: "search" }}
              />
            )}
            options={skills}
          ></Autocomplete>

          <Box display="flex" flexWrap="wrap" className={classes.skills}>
            {addedSkills.map((skill, index) => (
              <Box className={classes.skill} onClick={() => handleDelete(index)} key={index}>
                {skill}
              </Box>
            ))}
          </Box>
        </DialogContent>
        <ModalActions
          customClass={classes.modalActions}
          handleClose={handleClose}
          loading={loading}
        />
      </form>
    </Dialog>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  skills: {
    margin: "10px 0 2px"
  },
  skill: {
    backgroundColor: theme.palette.secondary.main,
    padding: "5px 10px",
    margin: "5px 10px 5px 0",
    borderRadius: "0.5rem",
    color: "#fff",
    cursor: "pointer"
  },
  title: {
    flex: 1
  },
  modalActions: {
    borderTop: "1px solid #a6a6a6",
    padding: theme.spacing(2, 3, 2)
  }
}));

export default SkillsAddModal;
