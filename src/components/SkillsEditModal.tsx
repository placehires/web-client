import { findSelectedOptions } from "@matchii-dev/react-component-library";
import { IconButton, Theme, Typography, useMediaQuery } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import DeleteIcon from "@material-ui/icons/Delete";
import { ExecutionResult } from "graphql";
import React, { useEffect, useRef, useState } from "react";
import { Skill } from "../generated/graphqlTypes";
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

  const medHeight = useMediaQuery("(min-height:600px)");
  const largeHeight = useMediaQuery("(min-height:960px)");
  const modalHeightSubstr = largeHeight ? 384 : medHeight ? 192 : 64;

  return (
    <ItemOperationDialog
      ref={modalRef}
      open={open}
      onClose={handleCancel}
      title="Edit Skills"
      onSave={handleUpdate}
      loadingSave={loading}
      noPadding
      maxHeight={`calc(100% - ${modalHeightSubstr}px`}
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
  skill: {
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
