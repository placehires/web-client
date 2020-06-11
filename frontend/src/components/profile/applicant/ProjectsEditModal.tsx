import React, { useEffect, useState } from "react";
import { ExecutionResult } from "graphql";
import Typography from "@material-ui/core/Typography";
import { IconButton, Theme } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import Dialog from "@material-ui/core/Dialog";
import DialogTitle from "@material-ui/core/DialogTitle";
import DeleteIcon from "@material-ui/icons/Delete";
import ModalActions from "../../ModalActions";
import { Project, UpdateApplicantProjectsMutation } from "../../../generated/graphqlTypes";

type ProjectsEditModalProps = {
  defaultProjects: Project[];
  open: boolean;
  setOpen: (open: boolean) => void;
  onSave: (projects: Project[]) => Promise<ExecutionResult<UpdateApplicantProjectsMutation>>;
  loading;
};

const ProjectsEditModal: React.FC<ProjectsEditModalProps> = ({
  defaultProjects,
  open,
  setOpen,
  onSave,
  loading
}) => {
  const [projects, setProjects] = useState(defaultProjects);
  const classes = useStyles();

  useEffect(() => setProjects(defaultProjects), [defaultProjects]);

  const handleClose = () => setOpen(false);

  // to reset the changes if not saved
  const handleCancel = () => {
    setOpen(false);
    setProjects(defaultProjects);
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    onSave(projects).then(handleClose);
  };

  const handleDelete = (index) => {
    setProjects(projects.filter((v, i) => index !== i));
  };

  return (
    <Dialog open={open} onClose={handleCancel} maxWidth="sm" fullWidth>
      <form onSubmit={handleUpdate}>
        <DialogTitle>Edit Projects</DialogTitle>
        <div className={classes.projects}>
          {projects.map((project, index) => (
            <ProjectRow project={project} key={index} onDelete={() => handleDelete(index)} />
          ))}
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

const ProjectRow = ({ project, onDelete }) => {
  const classes = useStyles();

  return (
    <div className={classes.project}>
      <Typography variant="subtitle1" className={classes.title} color="primary">
        <strong>{project.name}</strong>
      </Typography>
      <IconButton onClick={onDelete}>
        <DeleteIcon />
      </IconButton>
    </div>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  project: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    padding: theme.spacing(1, 3),
    borderTop: "1px solid rgba(0, 0, 0, 0.18)"
  },
  projects: {
    maxHeight: 550
  },
  title: {
    flexGrow: 1
  },
  modalActions: {
    borderTop: "1px solid rgba(0, 0, 0, 0.18)",
    padding: theme.spacing(2, 3, 2)
  }
}));

export default ProjectsEditModal;
