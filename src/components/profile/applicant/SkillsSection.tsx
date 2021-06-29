import { findSelectedOptions } from "@matchii-dev/react-component-library";
import { Box, useMediaQuery } from "@material-ui/core";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";
import { ExecutionResult } from "graphql";
import React, { useMemo } from "react";
import { useSkillsQuery } from "../../../generated/graphqlHooks";
import { useModalState } from "../../../hooks/dialogHooks";
import BoxLayout from "../../BoxLayout";
import HeaderWithActions from "../../HeaderWithActions";
import LoadingComponent from "../../LoadingComponent";
import SkillsAddModal from "./SkillsAddModal";
import SkillsEditModal from "./SkillsEditModal";
import { Theme } from "@material-ui/core/styles";

const skillsSpacing = 3;
const visibleSkillsNum = 8;

type SkillsSectionProps = {
  skills: string[];
  isCurrentUser?: boolean;
  updateSkills: (skills: string[]) => Promise<ExecutionResult<any>>;
};

const SkillsSection: React.FC<SkillsSectionProps> = ({ skills, isCurrentUser, updateSkills }) => {
  const { data: skillsData, loading } = useSkillsQuery();
  const [addOpen, openAdd, closeAdd] = useModalState();
  const [editOpen, openEdit, closeEdit] = useModalState();

  const skillsObjs = useMemo(
    () => findSelectedOptions(skills, skillsData?.skills, "_id"),
    [skillsData, skills]
  );
  if (!skills) skills = [];

  const isXs = useMediaQuery((theme: Theme) => theme.breakpoints.only("xs"));
  const visibleNum = isXs ? visibleSkillsNum / 2 : visibleSkillsNum;
  console.log(isXs);
  console.log(visibleNum);

  const visibleSkills = skillsObjs.slice(0, visibleNum);
  const expandableSkills =
    skillsObjs.length > visibleNum && skillsObjs.slice(visibleNum);
  console.log(visibleSkills);
  console.log(expandableSkills);

  if (loading) return <LoadingComponent />;

  const skillColumns = (skills: typeof skillsObjs) => (
    <Grid container spacing={3}>
      {skills.map(({ _id, name }) => (
        <Grid key={_id} item xs={12} sm={6}>
          <Typography variant="h6">{name}</Typography>
        </Grid>
      ))}
    </Grid>
  );

  return (
    <>
      <BoxLayout
        expandableArea={
          expandableSkills && <Box mt={skillsSpacing / 2}>{skillColumns(expandableSkills)}</Box>
        }
      >
        <HeaderWithActions
          title="Skills"
          actions={isCurrentUser && ["add", "edit"]}
          actionHandlers={[() => openAdd(), () => openEdit()]}
        />
        {skillColumns(visibleSkills)}
      </BoxLayout>
      <SkillsAddModal
        existingSkills={skills}
        open={addOpen}
        onClose={closeAdd}
        onSave={updateSkills}
      />
      <SkillsEditModal
        defaultSkills={skillsObjs}
        open={editOpen}
        onClose={closeEdit}
        onSave={updateSkills}
        loading={loading}
      />
    </>
  );
};

export default SkillsSection;
