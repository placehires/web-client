import { IconButton, Theme } from "@material-ui/core";
import Dialog from "@material-ui/core/Dialog";
import DialogTitle from "@material-ui/core/DialogTitle";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import DeleteIcon from "@material-ui/icons/Delete";
import { ExecutionResult } from "graphql";
import React, { useEffect, useState } from "react";

import { Project, UpdateApplicantProjectsMutation } from "../../../generated/graphqlTypes";
import DialogSaveDeleteActions from "../../dialog/DialogSaveDeleteActions";

type ProjectsEditModalProps = {
  defaultProjects: Project[];
  open: boolean;
  setOpen: (open: boolean) => void;
  onSave: (projects: Project[]) => Promise<ExecutionResult<UpdateApplicantProjectsMutation>>;
  loading: boolean;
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

  return <Dialog open={open} onClose={handleCancel} maxWidth="sm" fullWidth></Dialog>;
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
    flex: 1
  },
  modalActions: {
    borderTop: "1px solid rgba(0, 0, 0, 0.18)",
    padding: theme.spacing(2, 3, 2)
  }
}));

export default ProjectsEditModal;
