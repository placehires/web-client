import React, { useState } from "react";
import { ExecutionResult } from "graphql";
import Typography from "@material-ui/core/Typography";
import { Grid, Avatar, Divider, IconButton } from "@material-ui/core";
import BoxLayout from "../../BoxLayout";
import HeaderWithActions from "../../HeaderWithActions";
import EducationEditModal from "./EducationEditModal";
import EducationAddModal from "./EducationAddModal";
import { Education, UpdateApplicantEducationMutation } from "../../../generated/graphqlTypes";
import { makeStyles, Theme } from "@material-ui/core/styles";
import FiberManualRecordIcon from "@material-ui/icons/FiberManualRecord";
import AccessTimeIcon from "@material-ui/icons/AccessTime";
import EditIcon from "@material-ui/icons/Edit";
import { display } from "@material-ui/system";

type EducationSectionProps = {
  education: Education[];
  isCurrentUser?: boolean;
  updateEducation: (
    education: Education[]
  ) => Promise<ExecutionResult<UpdateApplicantEducationMutation>>;
  loading: boolean;
};

const EducationSection: React.FC<EducationSectionProps> = ({
  education,
  isCurrentUser,
  updateEducation,
  loading
}) => {
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [targetEducation, setTargetEducation] = useState(education[0]);
  const [editButtonHidden, setEditButtonHidden] = React.useState(true);

  console.log(education);
  console.log(editButtonHidden);
  const classes = useStyles();
  const handleMouseOver = (event: React.MouseEvent<HTMLElement | MouseEvent>) => {
    // setEditButtonHidden();
  };

  const handleMouseLeave = () => {
    setEditButtonHidden(true);
  };

  return (
    <>
      <BoxLayout>
        <HeaderWithActions
          title="Education"
          actions={isCurrentUser && ["add"]}
          actionHandlers={[() => setAddOpen(true)]}
          buttonType="icon"
        />
        <Grid container spacing={0}>
          {education.map((edu, index) => (
            <Grid container spacing={0} key={index}>
              <Grid item xs={2}>
                <Avatar className={classes.avatar}></Avatar>
              </Grid>
              <Grid item container spacing={0} xs={9}>
                <Grid item xs={12} sm={7}>
                  <Typography variant="h6">
                    <strong> {edu.institution} </strong>
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={5} className={classes.textWithIcon}>
                  <AccessTimeIcon />
                  <Typography variant="subtitle1">
                    {edu.startYear} to {edu.endYear}
                  </Typography>
                </Grid>
                <Grid item xs={3}>
                  <Typography variant="subtitle1">{edu.field}</Typography>
                </Grid>
                <Grid item xs={3} className={classes.textWithIcon}>
                  {/*<FiberManualRecordIcon className={classes.dot}/>*/}
                  <Typography variant="subtitle1">{edu.degree}</Typography>
                </Grid>
                <Grid item xs={6} className={classes.textWithIcon}>
                  {/*<FiberManualRecordIcon className={classes.dot}/>*/}
                  <Typography variant="subtitle1">{`${edu.grade}`}</Typography>
                </Grid>
                <Grid item xs={12}>
                  {index != education.length - 1 ? (
                    <Divider variant="middle" className={classes.divider} />
                  ) : null}
                </Grid>
              </Grid>
              <Grid
                item
                xs={1}
                className={classes.editIcon}
                onMouseEnter={handleMouseOver}
                onMouseLeave={handleMouseLeave}
              >
                <IconButton
                  onClick={() => {
                    setEditOpen(true);
                    setTargetEducation(edu);
                  }}
                >
                  <EditIcon color="primary" />
                </IconButton>
              </Grid>
            </Grid>
          ))}
        </Grid>
      </BoxLayout>
      <EducationAddModal
        existingEducation={education}
        open={addOpen}
        setOpen={setAddOpen}
        onSave={updateEducation}
        loading={loading}
      />
      <EducationEditModal
        defaultEducation={education}
        open={editOpen}
        setOpen={setEditOpen}
        onSave={updateEducation}
        loading={loading}
        targetEdu={targetEducation}
      />
    </>
  );
};

export const useStyles = makeStyles((theme: Theme) => ({
  avatar: {
    width: 60,
    height: 60
  },
  textWithIcon: {
    display: "flex",
    flexWrap: "nowrap",
    whiteSpace: "nowrap",
    "& svg": {
      marginRight: theme.spacing(1)
    }
  },
  divider: {
    marginTop: theme.spacing(2),
    marginBottom: theme.spacing(2)
  },
  dot: {
    width: 10,
    height: 10
  },
  editIcon: {
    position: "relative",
    left: theme.spacing(4)
  }
}));

export default EducationSection;
