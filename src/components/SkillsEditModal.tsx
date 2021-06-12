import { IconButton, Theme, Typography } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import DeleteIcon from "@material-ui/icons/Delete";
import { ExecutionResult } from "graphql";
import React, { useEffect, useRef, useState } from "react";
import { Skill } from "../generated/graphqlTypes";
import { findSelectedOptions } from "../utils/inputUtils";
import ReorderableList from "./animations/ReorderableList";
import ItemOperationDialog from "./dialog/ItemOperationDialog";

type SkillsEditModalProps = {
  defaultSkills: Skill[];
  open: boolean;
  onClose: () => void;
  onSave: (skillsIds: string[]) => Promise<ExecutionResult<any>>;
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
  const reorderedSkillsRef = useRef(defaultSkills.map((skill) => skill._id));
  const classes = useStyles();

  useEffect(() => setSkills(defaultSkills), [defaultSkills]);

  // To reset the changes if not saved
  const handleCancel = () => {
    onClose();
    setSkills(defaultSkills);
  };

  const handleUpdate = () => {
    onSave(reorderedSkillsRef.current).then(onClose);
  };

  const handleDelete = (skillId: string) => {
    reorderedSkillsRef.current = reorderedSkillsRef.current.filter((curId) => skillId !== curId);
    setSkills(findSelectedOptions(reorderedSkillsRef.current, skills, "_id"));
  };

  const modalRef = useRef(null);

  return (
    <ItemOperationDialog
      ref={modalRef}
      open={open}
      onClose={handleCancel}
      title="Edit Skills"
      onSave={handleUpdate}
      loadingSave={loading}
      noPadding
      maxHeight="calc(100% - 400px)"
    >
      <ReorderableList
        constraintRef={modalRef}
        items={skills.map((skill) => ({
          id: skill._id,
          node: (
            <>
              <Typography variant="h6" className={classes.title}>
                {skill.name}
              </Typography>
              <IconButton onClick={() => handleDelete(skill._id)}>
                <DeleteIcon />
              </IconButton>
            </>
          )
        }))}
        itemClassName={classes.skill}
        className={classes.skills}
        onOrderChange={(reorderedObjs) => {
          reorderedSkillsRef.current = reorderedObjs.map((item) => item.id);
        }}
      />
    </ItemOperationDialog>
  );
};

const useStyles = makeStyles<Theme>((theme: Theme) => ({
  title: {
    flex: 1
  },
  skills: {
    padding: "0",
    margin: "0",
    listStyleType: "none",
    overflowY: "auto"
  },
  skill: {
    cursor: "move",
    backgroundColor: "#fff",
    position: "relative",
    display: "flex",
    alignItems: "center",
    padding: theme.spacing(1, 3),
    "&:not(:first-child)": {
      borderTop: "1px solid rgba(0, 0, 0, 0.12)"
    }
  }
}));

export default SkillsEditModal;
