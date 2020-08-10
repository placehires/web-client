import React, { useEffect, useState } from "react";
import { ExecutionResult } from "graphql";
import Typography from "@material-ui/core/Typography";
import {Grid, IconButton, TextField, Theme} from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import Dialog from "@material-ui/core/Dialog";
import DialogTitle from "@material-ui/core/DialogTitle";
import DeleteIcon from "@material-ui/icons/Delete";
import ModalActions from "../../ModalActions";
import { Education, UpdateApplicantEducationMutation } from "../../../generated/graphqlTypes";
import Box from "@material-ui/core/Box";
import DialogContent from "@material-ui/core/DialogContent";

type EducationEditModalProps = {
  defaultEducation: Education[];
  open: boolean;
  setOpen: (open: boolean) => void;
  onSave: (education: any[]) => Promise<ExecutionResult<UpdateApplicantEducationMutation>>;
  loading: boolean;
  targetEdu ?: Education;
};

const EducationEditModal: React.FC<EducationEditModalProps> = ({
  defaultEducation,
  open,
  onSave,
  setOpen,
  loading,
  targetEdu
}) => {
  const [education, setEducation] = useState(defaultEducation);
  // const [targetEducation, setTargetEducation] = useState(targetEdu);
  const [institution, setInstitution] = useState(targetEdu.institution);
  const [grade, setGrade] = useState(targetEdu.grade); // added
  const [field, setField] = useState(targetEdu.field); //
  const [degree, setDegree] = useState(targetEdu.degree);
  const [startYear, setStartYear] = useState(targetEdu.startYear.toString(10));
  const [endYear, setEndYear] = useState(targetEdu.endYear.toString(10));
  const classes = useStyles();
  console.log("targetEdu is");
  console.log(targetEdu);

  useEffect(() => setEducation(defaultEducation), [defaultEducation, education]);
  useEffect(()=> { updateTargetEdu() }, [targetEdu]); // updates default value when targetEdu changes

  const updateTargetEdu = () => {
    setInstitution(targetEdu.institution);
    setDegree(targetEdu.degree);
    setStartYear(targetEdu.startYear.toString(10));
    setEndYear(targetEdu.endYear.toString(10));
    setGrade(targetEdu.grade);
    setField(targetEdu.field);
  };

  const handleClose = () => setOpen(false);

  // to reset the changes if not saved
  const handleCancel = () => {
    setOpen(false);
    setEducation(defaultEducation);
  };

  const handleUpdate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSave(education).then(handleClose);
  };

  const handleDelete = () => {
    setEducation(education.filter((v, i) => v !== targetEdu));
  };

  const handleUpdateEducation = (e: React.KeyboardEvent<HTMLDivElement>) =>{
    if (e.keyCode === 13) {
      e.preventDefault();
      setEducation(education.map(function(edu){return edu === targetEdu ? {
        institution,
        degree,
        startYear: parseInt(startYear),
        endYear: parseInt(endYear),
        grade,
        field
      }: edu}));
      setInstitution(targetEdu.institution);
      setDegree(targetEdu.degree);
      setStartYear(targetEdu.startYear.toString(10));
      setEndYear(targetEdu.endYear.toString(10));
      setGrade(targetEdu.grade);
      setField(targetEdu.field);
      // onSave(education).then(handleClose);
    }
  };

  // const inputErrors = () => {
  //   if (!institution || !startYear || !endYear || !degree) {
  //     setError("*All fields have to be filled out*");
  //     return true;
  //   }
  //   setError("");
  //   return false;
  // };

  return (
    <Dialog open={open} onClose={handleCancel} maxWidth="sm" fullWidth>
      <form onSubmit={handleUpdate}>
        <DialogTitle>Edit Education</DialogTitle>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={12}>
              <TextField
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  variant="outlined"
                  fullWidth
                  label="Institution"
                  onKeyDown={handleUpdateEducation}
              />
            </Grid>
            <Grid item xs={12} sm={12}>
              <TextField
                  value={degree}
                  onChange={(e) => setDegree(e.target.value)}
                  variant="outlined"
                  fullWidth
                  label="Degree"
                  onKeyDown={handleUpdateEducation}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                  value={startYear}
                  onChange={(e) => setStartYear(e.target.value)}
                  variant="outlined"
                  fullWidth
                  label="Start Year"
                  onKeyDown={handleUpdateEducation}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                  value={endYear}
                  onChange={(e) => setEndYear(e.target.value)}
                  variant="outlined"
                  fullWidth
                  label="End Year"
                  onKeyDown={handleUpdateEducation}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                  value={field}
                  onChange={(e) => setField(e.target.value)}
                  variant="outlined"
                  fullWidth
                  label="field"
                  onKeyDown={handleUpdateEducation}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  variant="outlined"
                  fullWidth
                  label="Grade"
                  onKeyDown={handleUpdateEducation}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <div className={classes.education}>

          <div className={classes.edu}>
            <IconButton onClick={() => handleDelete()} >
              <DeleteIcon />
            </IconButton>
          </div>
        </div>
        <ModalActions
          customClass={classes.modalActions}
          handleClose={handleCancel}
          loading={loading}
        />
      </form>
    </Dialog>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  edu: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    padding: theme.spacing(1, 3),
    borderTop: "1px solid rgba(0, 0, 0, 0.18)"
  },
  education: {
    maxHeight: 550
  },
  title: {
    flex: 1
  },
  modalActions: {
    borderTop: "1px solid rgba(0, 0, 0, 0.18)",
    padding: theme.spacing(2, 3, 2)
  }
}));

export default EducationEditModal;
