import React, { useState } from "react";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { ExecutionResult } from "graphql";
import Dialog from "@material-ui/core/Dialog";
import DialogTitle from "@material-ui/core/DialogTitle";
import { Grid, TextField } from "@material-ui/core";
import DialogContent from "@material-ui/core/DialogContent";
import Box from "@material-ui/core/Box";
import ModalActions from "../../ModalActions";
import { Project, UpdateApplicantProjectsMutation } from "../../../generated/graphqlTypes";

type ProjectsAddModalProps = {
  existingProjects: Project[];
  open: boolean;
  setOpen: (open: boolean) => void;
  onSave: (projects: Project[]) => Promise<ExecutionResult<UpdateApplicantProjectsMutation>>;
  loading: boolean;
};

const ProjectsAddModal: React.FC<ProjectsAddModalProps> = ({
  existingProjects,
  open,
  setOpen,
  onSave,
  loading
}) => {
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [link, setLink] = useState("");
  const [addedProjects, setAddedProjects] = useState<Project[]>([]);
  const classes = useStyles();

  const handleClose = () => {
    setOpen(false);
  };

  const handleAddProjects = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.keyCode === 13) {
      e.preventDefault();
      if (!inputErrors()) {
        setAddedProjects([
          ...addedProjects,
          {
            name,
            description,
            link
          }
        ]);
        setName("");
        setDescription("");
        setLink("");
      }
    }
  };

  const inputErrors = () => {
    if (!name || !description || !link) {
      setError("*All fields have to be filled out*");
      return true;
    }
    try {
      new URL(link);
    } catch (_) {
      setError("*Link Format is wrong*");
      return true;
    }
    setError("");
    return false;
  };

  const handleUpdate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSave([...existingProjects, ...addedProjects]).then(() => {
      setAddedProjects([]);
      handleClose();
    });
  };

  const handleDelete = (index: number) => {
    setAddedProjects(addedProjects.filter((v, i) => index !== i));
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleUpdate}>
        <DialogTitle>Add Projects</DialogTitle>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={12}>
              <TextField
                value={name}
                onChange={(e) => setName(e.target.value)}
                variant="outlined"
                fullWidth
                label="Project Name"
                onKeyDown={handleAddProjects}
              />
            </Grid>
            <Grid item xs={12} sm={12}>
              <TextField
                value={link}
                onChange={(e) => setLink(e.target.value)}
                variant="outlined"
                fullWidth
                label="Project Link"
                onKeyDown={handleAddProjects}
              />
            </Grid>
            <Grid item xs={12} sm={12}>
              <TextField
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                variant="outlined"
                fullWidth
                label="Description"
                onKeyDown={handleAddProjects}
                multiline
                rows={4}
              />
            </Grid>
          </Grid>
          <Box className={classes.projects}>{error}</Box>
          <Box display="flex" flexWrap="wrap" className={classes.projects}>
            {addedProjects.map((project, index) => (
              <Box className={classes.project} onClick={() => handleDelete(index)} key={index}>
                {project.name},{` ${project.link}`},{` ${project.description}`}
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
  projects: {
    margin: "10px 0 2px"
  },
  project: {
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

export default ProjectsAddModal;
