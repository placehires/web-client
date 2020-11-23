import { IconButton, Theme, Typography } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import DeleteIcon from "@material-ui/icons/Delete";
import { ExecutionResult } from "graphql";
import React, { useEffect, useState } from "react";

import ItemOperationDialog from "./dialog/ItemOperationDialog";

type SkillsEditModalProps = {
  defaultSkills: string[];
  open: boolean;
  onClose: () => void;
  onSave: (skills: string[]) => Promise<ExecutionResult<any>>;
  loading: boolean;
};

const SkillsEditModal: React.FC<SkillsEditModalProps> = ({
  defaultSkills,
  open,
  onClose,
  onSave,
  loading
}) => {
  const [skills, setSkills] = useState(defaultSkills);
  const classes = useStyles();

  useEffect(() => setSkills(defaultSkills), [defaultSkills]);

  // to reset the changes if not saved
  const handleCancel = () => {
    onClose();
    setSkills(defaultSkills);
  };

  const handleUpdate = () => {
    onSave(skills).then(onClose);
  };

  const handleDelete = (index: number) => {
    setSkills(skills.filter((v, i) => index !== i));
  };

  return (
    <ItemOperationDialog
      open={open}
      onClose={handleCancel}
      title="Edit Skills"
      onSave={handleUpdate}
      loadingSave={loading}
    >
      <div className={classes.skills}>
        {skills.map((skill, index) => (
          <div key={index} className={classes.skill}>
            <Typography variant="subtitle1" className={classes.title} color="primary">
              <strong>{skill}</strong>
            </Typography>
            <IconButton onClick={() => handleDelete(index)}>
              <DeleteIcon />
            </IconButton>
          </div>
        ))}
      </div>
    </ItemOperationDialog>
  );
};

const useStyles = makeStyles<Theme>((theme: Theme) => ({
  title: {
    flex: 1
  },
  skills: {
    maxHeight: 550
  },
  skill: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    padding: theme.spacing(1, 3),
    borderTop: "1px solid rgba(0, 0, 0, 0.18)"
  }
}));

export default SkillsEditModal;
