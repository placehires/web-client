import { findSelectedOptions } from "@matchii-dev/react-component-library";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";
import { ExecutionResult } from "graphql";
import React, { useMemo, useState } from "react";
import { useSkillsQuery } from "../generated/graphqlHooks";
import BoxLayout from "./BoxLayout";
import HeaderWithActions from "./HeaderWithActions";
import LoadingComponent from "./LoadingComponent";
import SkillsAddModal from "./SkillsAddModal";
import SkillsEditModal from "./SkillsEditModal";

type SkillsSectionProps = {
  skills: string[];
  isCurrentUser?: boolean;
  updateSkills: (skills: string[]) => Promise<ExecutionResult<any>>;
};

const SkillsSection: React.FC<SkillsSectionProps> = ({
  skills,
  isCurrentUser,
  updateSkills
}) => {
  const { data: skillsData, loading } = useSkillsQuery();
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  const skillsObjs = useMemo(
    () => findSelectedOptions(skills, skillsData?.skills, "_id"),
    [skillsData, skills]
  );
  if (!skills) skills = [];

  if (loading) return <LoadingComponent />;

  return (
    <>
      <BoxLayout>
        <HeaderWithActions
          title="Skills & Endorsement"
          actions={isCurrentUser && ["add", "edit"]}
          actionHandlers={[() => setAddOpen(true), () => setEditOpen(true)]}
        />
        <Grid container spacing={3}>
          {skillsObjs.map(({ _id, name }) => (
            <Grid key={_id} item xs={12} sm={6}>
              <Typography variant="h6">{name}</Typography>
            </Grid>
          ))}
        </Grid>
      </BoxLayout>
      <SkillsAddModal
        existingSkills={skills}
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onSave={updateSkills}
      />
      <SkillsEditModal
        defaultSkills={skillsObjs}
        open={editOpen}
        onClose={() => setEditOpen(false)}
        onSave={updateSkills}
        loading={loading}
      />
    </>
  );
};

export default SkillsSection;
