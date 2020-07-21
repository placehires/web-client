import React, { useState } from "react";
import { ExecutionResult } from "graphql";
import Typography from "@material-ui/core/Typography";
import { Grid, Divider, Avatar } from "@material-ui/core";
import BoxLayout from "../../BoxLayout";
import HeaderWithActions from "../../HeaderWithActions";
import ExperiencesEditModal from "./ExperiencesEditModal";
import ExperiencesAddModal from "./ExperiencesAddModal";
import { Experience, UpdateApplicantExperiencesMutation } from "../../../generated/graphqlTypes";
import { makeStyles, Theme } from "@material-ui/core/styles";
import LocationOnIcon from "@material-ui/icons/LocationOn";
import AccessTimeIcon from "@material-ui/icons/AccessTime";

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
  const classes = useStyles();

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
            <Grid container spacing={5} key={index}>
              <Grid item xs={1}>
                <Avatar className={classes.avatar}></Avatar>
              </Grid>
              <Grid item container spacing={0} xs={11}>
                <Grid item xs={12}>
                  <Typography variant="subtitle1" color="primary">
                    <strong> {title1} </strong>
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Typography variant="subtitle1" color="primary">
                    {experience.companyName}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={4} className={classes.textWithIcon}>
                  <AccessTimeIcon />
                  <Typography variant="subtitle1" color="primary">
                    {new Date(experience.startDate).toISOString().split("T")[0]} -{" "}
                    {new Date(experience.endDate).toISOString().split("T")[0]}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={4} className={classes.textWithIcon}>
                  <LocationOnIcon />
                  <Typography variant="subtitle1" color="primary">
                    location
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={12} flex-wrap="wrap">
                  <Typography variant="subtitle1">{experience.description}</Typography>
                  {index != experiences.length - 1 ? (
                    <Divider variant="middle" className={classes.divider} />
                  ) : null}
                </Grid>
              </Grid>
              {/*<Grid item />*/}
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

export const useStyles = makeStyles((theme: Theme) => ({
  avatar: {
    width: theme.spacing(6),
    height: theme.spacing(6)
  },
  divider: {
    marginTop: theme.spacing(2),
    marginBottom: theme.spacing(2)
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

export default ExperiencesSection;
