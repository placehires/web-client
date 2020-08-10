import React, { useState } from "react";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { ExecutionResult } from "graphql";
import Dialog from "@material-ui/core/Dialog";
import DialogTitle from "@material-ui/core/DialogTitle";
import { Grid, TextField } from "@material-ui/core";
import DialogContent from "@material-ui/core/DialogContent";
import Box from "@material-ui/core/Box";
import ModalActions from "../../ModalActions";
import { Education, UpdateApplicantEducationMutation } from "../../../generated/graphqlTypes";

type EducationAddModalProps = {
  existingEducation: Education[];
  open: boolean;
  setOpen: (open: boolean) => void;
  onSave: (education: Education[]) => Promise<ExecutionResult<UpdateApplicantEducationMutation>>;
  loading: boolean;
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
  const [grade, setGrade] = useState(""); // added
  const [field, setField] = useState(""); //
  const [degree, setDegree] = useState("");
  const [startYear, setStartYear] = useState("");
  const [endYear, setEndYear] = useState("");
  const [addedEducation, setAddedEducation] = useState([]);
  const [errorInstitution, setErrorInstitution] = useState(false);
  const [errorDegree, setErrorDegree] = useState(false);
  const [errorStartYear, setErrorStartYear] = useState(false);
  const [errorEndYear, setErrorEndYear] = useState(false);
  const [errorField, setErrorField] = useState(false);
  const [errorGrade, setErrorGrade] = useState(false);


  const classes = useStyles();

  const setErrorsFalse = () => {
    setErrorInstitution(false);
    setErrorDegree(false);
    setErrorStartYear(false);
    setErrorEndYear(false);
    setErrorField(false);
    setErrorGrade(false);

  };

  const handleClose = () => {
    setErrorsFalse();
    setOpen(false);
  };

  const handleAddEducation = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.keyCode === 13) {
      e.preventDefault();
      if (!inputErrors()) {
        setAddedEducation([
          ...addedEducation,
          {
            institution,
            degree,
            startYear: parseInt(startYear),
            endYear: parseInt(endYear),
            grade,
            field
          }
        ]);
        setInstitution("");
        setDegree("");
        setStartYear("");
        setEndYear("");
        setGrade("");
        setField("");
      }
    }
  };

  const inputErrors = () => {
    if (!institution || !startYear || !endYear || !degree) {
      setError("*All fields have to be filled out*");

      if (!institution){
        setErrorInstitution(true);
      }
      if (!startYear){
        setErrorStartYear(true);
      }
      if (!endYear){
        setErrorEndYear(true);
      }
      if (!degree){
        setErrorDegree(true);
      }
      if (!field){
        setErrorField(true);
      }
      if (!grade){
        setErrorGrade(true);
      }
      return true;
    }
    setError("");
    setErrorsFalse();
    return false;
  };

  const handleUpdate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSave([...existingEducation, ...addedEducation]).then(() => {
      setAddedEducation([]);
      handleClose();
    });
  };

  const handleDelete = (index: number) => {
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
                onChange={(e) => setInstitution(e.target.value)}
                variant="outlined"
                fullWidth
                label="Institution"
                onKeyDown={handleAddEducation}
                error={errorInstitution}
                helperText={errorInstitution && "Institution not filled in!"}
              />
            </Grid>
            <Grid item xs={12} sm={12}>
              <TextField
                value={degree}
                onChange={(e) => setDegree(e.target.value)}
                variant="outlined"
                fullWidth
                label="Degree"
                onKeyDown={handleAddEducation}
                error={errorDegree}
                helperText={errorDegree && "Degree not filled in!"}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                value={startYear}
                onChange={(e) => setStartYear(e.target.value)}
                variant="outlined"
                fullWidth
                label="Start Year"
                onKeyDown={handleAddEducation}
                error={errorStartYear}
                helperText={errorStartYear && "Start year not filled in!"}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                value={endYear}
                onChange={(e) => setEndYear(e.target.value)}
                variant="outlined"
                fullWidth
                label="End Year"
                onKeyDown={handleAddEducation}
                error={errorEndYear}
                helperText={errorEndYear && "End year not filled in!"}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                  value={field}
                  onChange={(e) => setField(e.target.value)}
                  variant="outlined"
                  fullWidth
                  label="field"
                  onKeyDown={handleAddEducation}
                  error={errorField}
                  helperText={errorField && "Field not filled in!"}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  variant="outlined"
                  fullWidth
                  label="Grade"
                  onKeyDown={handleAddEducation}
                  error={errorGrade}
                  helperText={errorGrade && "Grade not filled in!"}
              />
            </Grid>
          </Grid>
          <Box className={classes.education}>{error}</Box>
          <Box display="flex" flexWrap="wrap" className={classes.education}>
            {addedEducation.map((edu, index) => (
              <Box className={classes.edu} onClick={() => handleDelete(index)} key={index}>
                {edu.institution},{` ${edu.degree}`},{` ${edu.startYear} to ${edu.endYear}`}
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
    flex: 1
  },
  modalActions: {
    borderTop: "1px solid #a6a6a6",
    padding: theme.spacing(2, 3, 2)
  }
}));

export default EducationAddModal;
