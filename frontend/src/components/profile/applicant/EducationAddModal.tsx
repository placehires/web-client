import React, { useEffect, useState } from "react";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { ExecutionResult } from "graphql";
import Dialog from "@material-ui/core/Dialog";
import DialogTitle from "@material-ui/core/DialogTitle";
import ModalActions from "../../ModalActions";
import { Grid, TextField } from "@material-ui/core";
import DialogContent from "@material-ui/core/DialogContent";
import DeleteIcon from "@material-ui/icons/Delete";
import { Typography } from "@material-ui/core";
import IconButton from "@material-ui/core/IconButton";
import Box from "@material-ui/core/Box";

type EducationAddModalProps = {
  existingEducation: any[];
  open: boolean;
  setOpen: (open: boolean) => void;
  onSave: (education: any[]) => Promise<ExecutionResult<any>>;
  loading;
};

const EducationAddModal: React.FC<EducationAddModalProps> = ({
  existingEducation,
  open,
  setOpen,
  onSave,
  loading
}) => {
  const [error, setError] = useState("");
  const [institution, setInstitution] = useState("");
  const [degree, setDegree] = useState("");
  const [startYear, setStartYear] = useState("");
  const [endYear, setEndYear] = useState("");
  const [addedEducation, setAddedEducation] = useState([]);
  const classes = useStyles();

  const handleClose = () => {
    setOpen(false);
  };

  const handleAddEducation = e => {
    if (e.keyCode === 13) {
      e.preventDefault();
      if (!inputErrors()) {
        setAddedEducation([
          ...addedEducation,
          {
            institution: institution,
            degree: degree,
            startYear: parseInt(startYear),
            endYear: parseInt(endYear)
          }
        ]);
        setInstitution("");
        setDegree("");
        setStartYear("");
        setEndYear("");
      }
    }
  };

  const inputErrors = () => {
    if (!institution || !startYear || !endYear || !degree) {
      setError("*All fields have to be filled out*");
      return true;
    }
    setError("");
    return false;
  };

  const handleUpdate = e => {
    e.preventDefault();
    onSave([...existingEducation, ...addedEducation]).then(() => {
      setAddedEducation([]);
      handleClose();
    });
  };

  const handleDelete = index => {
    setAddedEducation(addedEducation.filter((v, i) => index !== i));
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleUpdate}>
        <DialogTitle>Add Education</DialogTitle>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={12}>
              <TextField
                value={institution}
                onChange={e => setInstitution(e.target.value)}
                variant="outlined"
                fullWidth
                label="Institution"
                onKeyDown={handleAddEducation}
              />
            </Grid>
            <Grid item xs={12} sm={12}>
              <TextField
                value={degree}
                onChange={e => setDegree(e.target.value)}
                variant="outlined"
                fullWidth
                label="Degree"
                onKeyDown={handleAddEducation}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                value={startYear}
                onChange={e => setStartYear(e.target.value)}
                variant="outlined"
                fullWidth
                label="Start Year"
                onKeyDown={handleAddEducation}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                value={endYear}
                onChange={e => setEndYear(e.target.value)}
                variant="outlined"
                fullWidth
                label="End Year"
                onKeyDown={handleAddEducation}
              />
            </Grid>
          </Grid>
          <Box className={classes.education}>{error}</Box>
          <Box display="flex" flexWrap="wrap" className={classes.education}>
            {addedEducation.map((edu, index) => (
              <Box
                className={classes.edu}
                onClick={() => handleDelete(index)}
                key={index}
              >
                {edu.institution},{" " + edu.degree},
                {" " + edu.startYear + " to " + edu.endYear}
              </Box>
            ))}
          </Box>
        </DialogContent>
        <ModalActions
          customClass={classes.modalActions}
          handleClose={handleClose}
          loading={loading}
        />
      </form>
    </Dialog>
  );
};

// @ts-ignore
const useStyles = makeStyles((theme: Theme) => ({
  education: {
    margin: "10px 0 2px"
  },
  edu: {
    backgroundColor: theme.palette.secondary.main,
    padding: "5px 10px",
    margin: "5px 10px 5px 0",
    borderRadius: "0.5rem",
    color: "#fff",
    cursor: "pointer"
  },
  title: {
    flexGrow: 1
  },
  modalActions: {
    borderTop: "1px solid #a6a6a6",
    padding: theme.spacing(2, 3, 2)
  }
}));

export default EducationAddModal;
