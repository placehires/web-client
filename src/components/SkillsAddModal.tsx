import { Box, TextField } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { ExecutionResult } from "graphql";
import React, { useState } from "react";

import { SKILL_MAPPING } from "../constants/general";
import ItemOperationDialog from "./dialog/ItemOperationDialog";

type SkillsAddModalProps = {
  existingSkills: string[];
  open: boolean;
  onClose: () => void;
  onSave: (skills: string[]) => Promise<ExecutionResult<any>>;
  loading: boolean;
};

const SkillsAddModal: React.FC<SkillsAddModalProps> = ({
  existingSkills,
  open,
  onClose,
  onSave,
  loading
}) => {
  const [skill, setSkill] = useState("");
  const [addedSkills, setAddedSkills] = useState([]);
  const classes = useStyles();
  const skills = Object.keys(SKILL_MAPPING);

  const handleAddSkill = (e: React.KeyboardEvent<HTMLDivElement>) => {
    console.log("KE DOWN");
    if (e.keyCode === 13) {
      e.preventDefault();
      if (skill && !addedSkills.includes(skill)) {
        setAddedSkills([...addedSkills, skill]);
      }
      setSkill("");
    }
  };

  const handleUpdate = () => {
    onSave([...existingSkills, ...addedSkills]).then(() => {
      setAddedSkills([]);
      onClose();
    });
  };

  const handleDelete = (index: number) => {
    setAddedSkills(addedSkills.filter((v, i) => index !== i));
  };

  return (
    <ItemOperationDialog
      open={open}
      onClose={onClose}
      title="Add Skills"
      onSave={handleUpdate}
      loadingSave={loading}
    >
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
      />

      <Box display="flex" flexWrap="wrap" className={classes.skills}>
        {addedSkills.map((skill, index) => (
          <Box className={classes.skill} onClick={() => handleDelete(index)} key={index}>
            {skill}
          </Box>
        ))}
      </Box>
    </ItemOperationDialog>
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
  }
}));

export default SkillsAddModal;
