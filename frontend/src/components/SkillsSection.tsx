import React, { useState } from "react";
import { ExecutionResult } from "graphql";
import Typography from "@material-ui/core/Typography";
import Grid from "@material-ui/core/Grid";
import BoxLayout from "./BoxLayout";
import HeaderWithActions from "./HeaderWithActions";
import SkillsEditModal from "./SkillsEditModal";
import SkillsAddModal from "./SkillsAddModal";

type SkillsSectionProps = {
  skills: string[];
  isCurrentUser?: boolean;
  updateSkills: (skills: string[]) => Promise<ExecutionResult<any>>;
  loading: boolean;
};

const SkillsSection: React.FC<SkillsSectionProps> = ({
  skills,
  isCurrentUser,
  updateSkills,
  loading
}) => {
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  return (
    <>
      <BoxLayout>
        <HeaderWithActions
          title="Skills"
          actions={isCurrentUser && ["add", "edit"]}
          actionHandlers={[() => setAddOpen(true), () => setEditOpen(true)]}
          buttonType="icon"
        />
        <Grid container spacing={2}>
          {skills.map((skill, index) => (
            <Grid item xs={12} sm={6} key={index}>
              <Typography variant="subtitle1" color="primary">
                <strong>{skill}</strong>
              </Typography>
            </Grid>
          ))}
        </Grid>
      </BoxLayout>
      <SkillsAddModal
        existingSkills={skills}
        open={addOpen}
        setOpen={setAddOpen}
        onSave={updateSkills}
        loading={loading}
      />
      <SkillsEditModal
        defaultSkills={skills}
        open={editOpen}
        setOpen={setEditOpen}
        onSave={updateSkills}
        loading={loading}
      />
    </>
  );
};

export default SkillsSection;
