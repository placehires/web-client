import { Box } from "@material-ui/core";
import Grid from "@material-ui/core/Grid";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import { ExecutionResult } from "graphql";
import React, { useState } from "react";
import { SKILL_MAPPING } from "../constants/general";
import BoxLayout from "./BoxLayout";
import HeaderWithActions from "./HeaderWithActions";
import SkillsAddModal from "./SkillsAddModal";
import SkillsEditModal from "./SkillsEditModal";

type SkillsSectionProps = {
  skills: string[];
  isCurrentUser?: boolean;
  updateSkills: (skills: string[]) => Promise<ExecutionResult<any>>;
  loading: boolean;
};

const SkillsSection: React.FC<SkillsSectionProps> = ({
  skills = [],
  isCurrentUser,
  updateSkills,
  loading
}) => {
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const softSkills: string[] = [];
  const hardSkills: string[] = [];
  const otherSkills: string[] = [];
  skills.forEach((skill) => {
    if (SKILL_MAPPING[skill] == "SOFTSKILL") {
      softSkills.push(skill);
    } else if (SKILL_MAPPING[skill] == "HARDSKILL") {
      hardSkills.push(skill);
    } else {
      otherSkills.push(skill);
    }
  });

  return (
    <>
      <BoxLayout>
        <HeaderWithActions
          title="Skills & Endorsement"
          actions={isCurrentUser && ["add", "edit"]}
          actionHandlers={[() => setAddOpen(true), () => setEditOpen(true)]}
        />
        <Grid container direction="column" spacing={4}>
          <SkillCategory
            title="SOFT SKILLS"
            description="Examples: leadership, time management"
            skillCategory={softSkills}
          />
          <SkillCategory
            title="HARD SKILLS"
            description="Examples: leadership, time management"
            skillCategory={hardSkills}
          />
          <SkillCategory
            title="OTHER SKILLS"
            description="Examples: leadership, time management"
            skillCategory={otherSkills}
          />
        </Grid>
      </BoxLayout>
      <SkillsAddModal
        existingSkills={skills}
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onSave={updateSkills}
        loading={loading}
      />
      <SkillsEditModal
        defaultSkills={skills}
        open={editOpen}
        onClose={() => setEditOpen(false)}
        onSave={updateSkills}
        loading={loading}
      />
    </>
  );
};

type SkillCategoryProps = {
  skillCategory: string[];
  description: string;
  title: string;
};

const SkillCategory: React.FC<SkillCategoryProps> = ({ skillCategory, description, title }) => {
  return (
    <Grid item container spacing={2}>
      <Grid item xs={12}>
        <Typography variant="h6" color="primary">
          <strong> {title} </strong>
        </Typography>
      </Grid>
      <Grid item xs={12}>
        <Typography variant="subtitle2">{description}</Typography>
      </Grid>
      {skillCategory.map((skill, index) => (
        <Grid item xs={12} sm={6} md={4} key={index}>
          <Box {...skillBoxProps} textAlign="center">
            <Typography>{skill}</Typography>
          </Box>
        </Grid>
      ))}
    </Grid>
  );
};

const skillBoxProps = {
  borderRadius: 16,
  bgcolor: "background.paper",
  borderColor: "grey.500",
  m: 1,
  border: 1,
  style: { width: "10rem", height: "2rem" }
};

export const useStyles = makeStyles((theme: Theme) => ({
  spacing: {
    margin: theme.spacing(2)
  },
  textWithIcon: {
    display: "flex",
    flexWrap: "nowrap",
    whiteSpace: "nowrap",
    "& svg": {
      marginRight: theme.spacing(1)
    }
  }
}));

export default SkillsSection;
