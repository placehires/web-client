import React, { useState } from "react";
import { ExecutionResult } from "graphql";
import Typography from "@material-ui/core/Typography";
import Grid from "@material-ui/core/Grid";
import BoxLayout from "../../BoxLayout";
import HeaderWithActions from "../../HeaderWithActions";
import EducationEditModal from "./EducationEditModal";
import EducationAddModal from "./EducationAddModal";
import { Education, UpdateApplicantEducationMutation } from "../../../generated/graphqlTypes";

type Accomplishment = {
  name: string;
  description: string;
};

type AccompolishmentSectionProps = {
  education: Accomplishment[];
  isCurrentUser?: boolean;
  updateAccomplishment: (
    accomplishment: Accomplishment[]
  ) => Promise<ExecutionResult<UpdateApplicantEducationMutation>>;
  loading: boolean;
};

const EducationSection: React.FC<AccompolishmentSectionProps> = ({
  education,
  isCurrentUser,
  updateAccomplishment,
  loading
}) => {
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  return (
    <>
      {/*<BoxLayout>*/}
      {/*  <HeaderWithActions*/}
      {/*    title="Education"*/}
      {/*    actions={isCurrentUser && ["add", "edit"]}*/}
      {/*    actionHandlers={[() => setAddOpen(true), () => setEditOpen(true)]}*/}
      {/*    buttonType="icon"*/}
      {/*  />*/}
      {/*  <Grid container spacing={0}>*/}
      {/*    {education.map((edu, index) => (*/}
      {/*      <Grid container spacing={0} key={index}>*/}
      {/*        <Grid item xs={12} sm={12}>*/}
      {/*          <Typography variant="subtitle1" color="primary">*/}
      {/*            <strong>{edu.degree}</strong>*/}
      {/*          </Typography>*/}
      {/*        </Grid>*/}
      {/*        <Grid item xs={12} sm={7} flex-wrap="wrap">*/}
      {/*          <Typography variant="subtitle1">{edu.institution}</Typography>*/}
      {/*        </Grid>*/}
      {/*        <Grid item xs={12} sm={5}>*/}
      {/*          <Typography variant="subtitle1">*/}
      {/*            {edu.startYear} to {edu.endYear}*/}
      {/*          </Typography>*/}
      {/*        </Grid>*/}
      {/*      </Grid>*/}
      {/*    ))}*/}
      {/*  </Grid>*/}
      {/*</BoxLayout>*/}
      {/*<EducationAddModal*/}
      {/*  existingEducation={education}*/}
      {/*  open={addOpen}*/}
      {/*  setOpen={setAddOpen}*/}
      {/*  onSave={updateEducation}*/}
      {/*  loading={loading}*/}
      {/*/>*/}
      {/*<EducationEditModal*/}
      {/*  defaultEducation={education}*/}
      {/*  open={editOpen}*/}
      {/*  setOpen={setEditOpen}*/}
      {/*  onSave={updateEducation}*/}
      {/*  loading={loading}*/}
      {/*/>*/}
    </>
  );
};

export default EducationSection;
