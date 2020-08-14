import React, { useState } from "react";
import { ExecutionResult } from "graphql";
import Typography from "@material-ui/core/Typography";
import { Grid, Divider, Avatar } from "@material-ui/core";
import BoxLayout from "../../BoxLayout";
import HeaderWithActions from "../../HeaderWithActions";
import ExperiencesEditModal from "./ExperiencesEditModal";
import ExperiencesAddModal from "./ExperiencesAddModal";
import {Education, Experience} from "../../../generated/graphqlTypes";
import { makeStyles, Theme } from "@material-ui/core/styles";
import LocationOnIcon from "@material-ui/icons/LocationOn";
import AccessTimeIcon from "@material-ui/icons/AccessTime";
import SectionWithHoverEdit from "../../SectionWithHoverEdit";

// type ExperiencesSectionProps = {
//   experiences: Experience[];
//   isCurrentUser?: boolean;
//   updateExperiences: (
//     experiences: Experience[]
//   ) => Promise<ExecutionResult<UpdateApplicantExperiencesMutation>>;
//   loading: boolean;
// };

type ExperiencesSectionProps = {
  education: Education[];
  isCurrentUser?: boolean;
};


const ExperiencesSection: React.FC<ExperiencesSectionProps> = ({
  experiences,
  isCurrentUser,
}) => {
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [experienceToUpdate, setExperienceToUpdate] = useState(experiences[0]);
  const title1 = "Hiring Manager"; // title is still mock data TODO: replace with user data
  const classes = useStyles();

  return (
    <>
      <BoxLayout>
        <HeaderWithActions
          title="Experiences"
          actions={isCurrentUser && ["add", "edit"]}
          actionHandlers={[() => setAddOpen(true), () => setEditOpen(true)]}
        />
        {experiences.map((experience, index) => (
          <SectionWithHoverEdit
              key={index}
              onIconClick={() => {
                setExperienceToUpdate(experience);
                setEditOpen(true);
              }}
          >
          <Grid container spacing={0}>
            <Grid item xs={2}>
              <Avatar className={classes.avatar} />
            </Grid>
            <Grid item container spacing={0} xs={10}>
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
                <Typography variant="subtitle1">
                  {new Date(experience.startDate).toISOString().split("T")[0]} -{" "}
                  {new Date(experience.endDate).toISOString().split("T")[0]}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={4} className={classes.textWithIcon}>
                <LocationOnIcon />
                <Typography variant="subtitle1">location</Typography>
              </Grid>
              <Grid item xs={12} sm={12} flex-wrap="wrap">
                <Typography variant="subtitle1">{experience.description}</Typography>
                {index != experiences.length - 1 ? (
                  <Divider variant="middle" className={classes.divider} />
                ) : null}
              </Grid>
            </Grid>
          </Grid>
          </SectionWithHoverEdit>
        ))}
      </BoxLayout>

      <ExperiencesAddModal open={addOpen} onClose={() => setAddOpen(false)} />
      {experienceToUpdate && (
          <ExperiencesEditModal
              defaultExperience={experienceToUpdate}
              open={editOpen}
              onClose={() => setEditOpen(false)}
          />
      )}
    </>
  );
};

export const useStyles = makeStyles((theme: Theme) => ({
  avatar: {
    width: 75,
    height: 75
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
