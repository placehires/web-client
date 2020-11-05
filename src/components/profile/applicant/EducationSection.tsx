import { Avatar, Divider, Grid } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import AccessTimeIcon from "@material-ui/icons/AccessTime";
import React, { useState } from "react";

import { Education } from "../../../generated/graphqlTypes";
import BoxLayout from "../../BoxLayout";
import HeaderWithActions from "../../HeaderWithActions";
import SectionWithHoverEdit from "../../SectionWithHoverEdit";
import EducationAddModal from "./EducationAddModal";
import EducationEditModal from "./EducationEditModal";

type EducationSectionProps = {
  education: Education[];
  isCurrentUser?: boolean;
};

const EducationSection: React.FC<EducationSectionProps> = ({ education, isCurrentUser }) => {
  const classes = useStyles();
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [educationToUpdate, setEducationToUpdate] = useState(education[0]);

  return (
    <>
      <BoxLayout>
        <HeaderWithActions
          title="Education"
          actions={isCurrentUser && ["add"]}
          actionHandlers={[() => setAddOpen(true)]}
        />
        {education.map((edu, index) => (
          <SectionWithHoverEdit
            key={index}
            onIconClick={() => {
              setEducationToUpdate(edu);
              setEditOpen(true);
            }}
          >
            <Grid container spacing={0}>
              <Grid item xs={2}>
                <Avatar className={classes.avatar} />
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
            </Grid>
          </SectionWithHoverEdit>
        ))}
      </BoxLayout>
      <EducationAddModal open={addOpen} onClose={() => setAddOpen(false)} />
      {educationToUpdate && (
        <EducationEditModal
          defaultEducation={educationToUpdate}
          open={editOpen}
          onClose={() => setEditOpen(false)}
        />
      )}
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
