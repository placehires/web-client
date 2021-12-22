import { findSelectedOptions } from "@matchii-dev/react-component-library";
import { FiberManualRecord } from "@mui/icons-material";
import { Box, useMediaQuery } from "@mui/material";
import Grid from "@mui/material/Grid";
import { Theme } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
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
    <Grid container columnSpacing={3} rowSpacing={1}>
      {skills.map(({ _id, name }) => (
        <Grid key={_id} item xs={12} sm={6} sx={{ display: "flex", alignItems: "center" }}>
          <FiberManualRecord fontSize="small" color="primary" sx={{ fontSize: 8, mr: "0.5rem" }} />
          <Typography color="textSecondary" fontWeight={400}>
            {name}
          </Typography>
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
