import { findSelectedOptions } from "@matchii-dev/react-component-library";
import { Box, useMediaQuery } from "@material-ui/core";
import Grid from "@material-ui/core/Grid";
import { Theme } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import { ExecutionResult } from "graphql";
import React, { useMemo } from "react";
import { useSkillsQuery } from "../../../generated/graphqlHooks";
import { useModalState } from "../../../hooks/dialogHooks";
import { splitArray } from "../../../utils/utils";
import BoxLayout from "../../BoxLayout";
import HeaderWithActions from "../../HeaderWithActions";
import LoadingComponent from "../../LoadingComponent";
import SkillsAddModal from "./SkillsAddModal";
import SkillsEditModal from "./SkillsEditModal";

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

  const [visibleSkills, expandableSkills] = splitArray(skillsObjs, visibleNum);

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
          !!expandableSkills.length && (
            <Box mt={skillsSpacing / 2}>{skillColumns(expandableSkills)}</Box>
          )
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
