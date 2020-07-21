import React, { useState } from "react";
import { ExecutionResult } from "graphql";
import Typography from "@material-ui/core/Typography";
import Grid from "@material-ui/core/Grid";
import BoxLayout from "./BoxLayout";
import HeaderWithActions from "./HeaderWithActions";
import SkillsEditModal from "./SkillsEditModal";
import SkillsAddModal from "./SkillsAddModal";
import { Paper, Box} from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { borders } from '@material-ui/system';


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
  const classes = useStyles();
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  return (
    <>
      <BoxLayout>
        <HeaderWithActions
          title="Skills & Endorsement"
          actions={isCurrentUser && ["add", "edit"]}
          actionHandlers={[() => setAddOpen(true), () => setEditOpen(true)]}
          buttonType="icon"
        />
        <Grid container spacing={2}>
          {skills.map((skill, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Box {...defaultProps} textAlign="center">
                <Typography>
                  <strong>{skill}</strong>
                </Typography>
              </Box>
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
const defaultProps = {
  borderRadius : 16,
  bgcolor: 'background.paper',
  borderColor: 'grey.500',
  m: 1,
  border: 1,
  style: { width: '8rem', height: '2rem' },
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
