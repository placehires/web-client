import React, { useState } from "react";
import { ExecutionResult } from "graphql";
import Typography from "@material-ui/core/Typography";
import BoxLayout from "../../BoxLayout";
import HeaderWithActions from "../../HeaderWithActions";
import Grid from "@material-ui/core/Grid";
import ExperiencesEditModal from "./ExperiencesEditModal";
import ExperiencesAddModal from "./ExperiencesAddModal";

type ExperiencesSectionProps = {
  experiences: any[];
  isCurrentUser?: boolean;
  updateExperiences: (experiences: any[]) => Promise<ExecutionResult<any>>;
  loading: boolean;
};

const ExperiencesSection: React.FC<ExperiencesSectionProps> = ({
  experiences,
  isCurrentUser,
  updateExperiences,
  loading
}) => {
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  return (
    <>
      <BoxLayout>
        <HeaderWithActions
          title="Experiences"
          actions={isCurrentUser && ["add", "edit"]}
          actionHandlers={[() => setAddOpen(true), () => setEditOpen(true)]}
        />
        <Grid container spacing={0}>
          {experiences.map((experience, index) => (
            <Grid container spacing={0} key={index}>
              <Grid item xs={12} sm={7}>
                <Typography variant="subtitle1" color="primary">
                  <strong>{experience.companyName}</strong>
                </Typography>
              </Grid>
              <Grid item xs={12} sm={5}>
                <Typography variant="subtitle1" color="primary">
                  <strong>
                    {new Date(experience.startDate).toISOString().split("T")[0]}{" "}
                    to{" "}
                    {new Date(experience.endDate).toISOString().split("T")[0]}
                  </strong>
                </Typography>
              </Grid>
              <Grid item xs={12} sm={12} flex-wrap="wrap">
                <Typography variant="subtitle1">
                  {experience.description}
                </Typography>
              </Grid>
            </Grid>
          ))}
        </Grid>
      </BoxLayout>
      <ExperiencesAddModal
        existingExperiences={experiences}
        open={addOpen}
        setOpen={setAddOpen}
        onSave={updateExperiences}
        loading={loading}
      />
      <ExperiencesEditModal
        defaultExperiences={experiences}
        open={editOpen}
        setOpen={setEditOpen}
        onSave={updateExperiences}
        loading={loading}
      />
    </>
  );
};

export default ExperiencesSection;
