import React, { useState } from "react";
import { ExecutionResult } from "graphql";
import Typography from "@material-ui/core/Typography";
import { Grid, Divider, Hidden} from "@material-ui/core";
import BoxLayout from "../../BoxLayout";
import HeaderWithActions from "../../HeaderWithActions";
import ExperiencesEditModal from "./ExperiencesEditModal";
import ExperiencesAddModal from "./ExperiencesAddModal";
import { Experience, UpdateApplicantExperiencesMutation } from "../../../generated/graphqlTypes";

type ExperiencesSectionProps = {
  experiences: Experience[];
  isCurrentUser?: boolean;
  updateExperiences: (
    experiences: Experience[]
  ) => Promise<ExecutionResult<UpdateApplicantExperiencesMutation>>;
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
  const title1 = "Hiring Manager";

  return (
    <>
      <BoxLayout>
        <HeaderWithActions
          title="Experiences"
          actions={isCurrentUser && ["add", "edit"]}
          actionHandlers={[() => setAddOpen(true), () => setEditOpen(true)]}
          buttonType="icon"
        />
        <Grid container spacing={0}>
          {experiences.map((experience, index) => (
            <Grid container spacing={0} key={index}>
              <Grid item xs={12} sm={7}>
                <Typography variant="subtitle1" color="primary">
                  {title1}
                </Typography>
                <Typography variant="subtitle1" color="primary">
                  <strong>{experience.companyName}</strong>
                </Typography>
              </Grid>
              <Grid item xs={12} sm={5}>
                <Typography variant="subtitle1" color="primary">
                  <strong>
                    {new Date(experience.startDate).toISOString().split("T")[0]} to{" "}
                    {new Date(experience.endDate).toISOString().split("T")[0]}
                  </strong>
                </Typography>
              </Grid>
              <Grid item xs={12} sm={12} flex-wrap="wrap">
                <Typography variant="subtitle1">{experience.description}</Typography>
                 {index!= (experiences.length - 1) ? <Divider/>: null}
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
