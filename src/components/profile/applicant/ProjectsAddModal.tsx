// import Dialog from "@material-ui/core/Dialog";
// import { makeStyles, Theme } from "@material-ui/core/styles";
// import { ExecutionResult } from "graphql";
// import React, { useState } from "react";
// import { Project, UpdateApplicantProjectsMutation } from "../../../generated/graphqlTypes";
//
// type ProjectsAddModalProps = {
//   existingProjects: Project[];
//   open: boolean;
//   setOpen: (open: boolean) => void;
//   onSave: (projects: Project[]) => Promise<ExecutionResult<UpdateApplicantProjectsMutation>>;
//   loading: boolean;
// };
//
// const ProjectsAddModal: React.FC<ProjectsAddModalProps> = ({
//   existingProjects,
//   open,
//   setOpen,
//   onSave,
//   loading
// }) => {
//   const [error, setError] = useState("");
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");
//   const [link, setLink] = useState("");
//   const [addedProjects, setAddedProjects] = useState<Project[]>([]);
//   const classes = useStyles();
//
//   const handleClose = () => {
//     setOpen(false);
//   };
//
//   return (
//     <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
//       {/*<form onSubmit={handleUpdate}>*/}
//       {/*  <DialogTitle>Add Projects</DialogTitle>*/}
//       {/*  <DialogContent>*/}
//       {/*    <Grid container spacing={2}>*/}
//       {/*      <Grid item xs={12} sm={12}>*/}
//       {/*        <TextField*/}
//       {/*          value={name}*/}
//       {/*          onChange={(e) => setName(e.target.value)}*/}
//       {/*          variant="outlined"*/}
//       {/*          fullWidth*/}
//       {/*          label="Project Name"*/}
//       {/*          onKeyDown={handleAddProjects}*/}
//       {/*        />*/}
//       {/*      </Grid>*/}
//       {/*      <Grid item xs={12} sm={12}>*/}
//       {/*        <TextField*/}
//       {/*          value={link}*/}
//       {/*          onChange={(e) => setLink(e.target.value)}*/}
//       {/*          variant="outlined"*/}
//       {/*          fullWidth*/}
//       {/*          label="Project Link"*/}
//       {/*          onKeyDown={handleAddProjects}*/}
//       {/*        />*/}
//       {/*      </Grid>*/}
//       {/*      <Grid item xs={12} sm={12}>*/}
//       {/*        <TextField*/}
//       {/*          value={description}*/}
//       {/*          onChange={(e) => setDescription(e.target.value)}*/}
//       {/*          variant="outlined"*/}
//       {/*          fullWidth*/}
//       {/*          label="Description"*/}
//       {/*          onKeyDown={handleAddProjects}*/}
//       {/*          multiline*/}
//       {/*          rows={4}*/}
//       {/*        />*/}
//       {/*      </Grid>*/}
//       {/*    </Grid>*/}
//       {/*    <Box className={classes.projects}>{error}</Box>*/}
//       {/*    <Box display="flex" flexWrap="wrap" className={classes.projects}>*/}
//       {/*      {addedProjects.map((project, index) => (*/}
//       {/*        <Box className={classes.project} onClick={() => handleDelete(index)} key={index}>*/}
//       {/*          {project.name},{` ${project.link}`},{` ${project.description}`}*/}
//       {/*        </Box>*/}
//       {/*      ))}*/}
//       {/*    </Box>*/}
//       {/*  </DialogContent>*/}
//       {/*  <DialogSaveDeleteActions*/}
//       {/*    customClass={classes.modalActions}*/}
//       {/*    handleClose={handleClose}*/}
//       {/*    loading={loading}*/}
//       {/*  />*/}
//       {/*</form>*/}
//     </Dialog>
//   );
// };
//
// const useStyles = makeStyles((theme: Theme) => ({
//   projects: {
//     margin: "10px 0 2px"
//   },
//   project: {
//     backgroundColor: theme.palette.secondary.main,
//     padding: "5px 10px",
//     margin: "5px 10px 5px 0",
//     borderRadius: "0.5rem",
//     color: "#fff",
//     cursor: "pointer"
//   },
//   title: {
//     flex: 1
//   },
//   modalActions: {
//     borderTop: "1px solid #a6a6a6",
//     padding: theme.spacing(2, 3, 2)
//   }
// }));
//
// export default ProjectsAddModal;
