import React, { useEffect, useState } from "react";
import { ExecutionResult } from "graphql";
import Typography from "@material-ui/core/Typography";
import { IconButton, Theme } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import Dialog from "@material-ui/core/Dialog";
import DialogTitle from "@material-ui/core/DialogTitle";
import DeleteIcon from "@material-ui/icons/Delete";
import DialogSaveDeleteActions from "../../DialogSaveDeleteActions";
import { Experience, UpdateApplicantExperiencesMutation } from "../../../generated/graphqlTypes";

type ExperiencesEditModalProps = {
  defaultExperiences: Experience[];
  open: boolean;
  setOpen: (open: boolean) => void;
  onSave: (
    experiences: Experience[]
  ) => Promise<ExecutionResult<UpdateApplicantExperiencesMutation>>;
  loading: boolean;
};

const ExperiencesEditModal: React.FC<ExperiencesEditModalProps> = ({
  defaultExperiences,
  open,
  setOpen,
  onSave,
  loading
}) => {
  const [experiences, setExperiences] = useState(defaultExperiences);
  const classes = useStyles();

  useEffect(() => setExperiences(defaultExperiences), [defaultExperiences]);

  const handleClose = () => setOpen(false);

  // to reset the changes if not saved
  const handleCancel = () => {
    setOpen(false);
    setExperiences(defaultExperiences);
  };

  const handleUpdate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSave(experiences).then(handleClose);
  };

  const handleDelete = (index: number) => {
    setExperiences(experiences.filter((v, i) => index !== i));
  };

  return (
    <Dialog open={open} onClose={handleCancel} maxWidth="sm" fullWidth>
      <form onSubmit={handleUpdate}>
        <DialogTitle>Edit Experiences</DialogTitle>
        <div className={classes.experiences}>
          {experiences.map((experience, index) => (
            <div key={index} className={classes.experience}>
              <Typography variant="subtitle1" className={classes.title} color="primary">
                <strong>
                  {`${experience.companyName} `}
                  from {`${new Date(experience.startDate).toISOString().split("T")[0]} `}
                  to {new Date(experience.endDate).toISOString().split("T")[0]}
                </strong>
              </Typography>
              <IconButton onClick={() => handleDelete(index)}>
                <DeleteIcon />
              </IconButton>
            </div>
          ))}
        </div>
        {/*<DialogSaveDeleteActions*/}
        {/*  customClass={classes.modalActions}*/}
        {/*  handleClose={handleCancel}*/}
        {/*  loading={loading}*/}
        {/*/>*/}
      </form>
    </Dialog>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  experience: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    padding: theme.spacing(1, 3),
    borderTop: "1px solid rgba(0, 0, 0, 0.18)"
  },
  experiences: {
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

export default ExperiencesEditModal;
