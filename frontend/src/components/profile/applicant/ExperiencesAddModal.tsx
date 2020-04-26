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

type ExperiencesAddModalProps = {
  existingExperiences: any[];
  open: boolean;
  setOpen: (open: boolean) => void;
  onSave: (experiences: any[]) => Promise<ExecutionResult<any>>;
  loading;
};

const ExperiencesAddModal: React.FC<ExperiencesAddModalProps> = ({
  existingExperiences,
  open,
  setOpen,
  onSave,
  loading
}) => {
  const [error, setError] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const classes = useStyles();

  const handleClose = () => {
    setOpen(false);
  };

  const inputErrors = () => {
    if (!endDate || !startDate || !companyName || !description) {
      setError("*All fields have to be filled out*");
      return true;
    }
    let start = new Date(startDate).getTime();
    let end = new Date(endDate).getTime();

    if (!start || startDate.length != 10 || !end || endDate.length != 10) {
      setError("*Date format is wrong*");
      return true;
    }
    setError("");
    return false;
  };

  const handleUpdate = e => {
    e.preventDefault();
    if (!inputErrors()) {
      const newExperience = {
        companyName,
        startDate: new Date(startDate).getTime(),
        endDate: new Date(endDate).getTime(),
        description: description
      };
      onSave([...existingExperiences, newExperience]).then(() => {
        handleClose();
        setCompanyName("");
        setDescription("");
        setEndDate("");
        setStartDate("");
      });
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleUpdate}>
        <DialogTitle>Add Experience</DialogTitle>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={12}>
              <TextField
                value={companyName}
                onChange={e => setCompanyName(e.target.value)}
                variant="outlined"
                fullWidth
                label="Company Name"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                value={startDate}
                onChange={e => setStartDate(e.target.value)}
                variant="outlined"
                fullWidth
                label="Start Date (yyyy-mm-dd)"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                value={endDate}
                onChange={e => setEndDate(e.target.value)}
                variant="outlined"
                fullWidth
                label="End Date (yyyy-mm-dd)"
              />
            </Grid>
            <Grid item xs={12} sm={12}>
              <TextField
                value={description}
                onChange={e => setDescription(e.target.value)}
                variant="outlined"
                fullWidth
                label="Description"
                multiline
                rows={4}
              />
            </Grid>
          </Grid>
          <Box className={classes.experiences}>{error}</Box>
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
  experiences: {
    margin: "10px 0 2px"
  },
  modalActions: {
    borderTop: "1px solid #a6a6a6",
    padding: theme.spacing(2, 3, 2)
  }
}));

export default ExperiencesAddModal;
