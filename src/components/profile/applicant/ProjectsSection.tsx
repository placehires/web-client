// import Grid from "@material-ui/core/Grid";
// import Typography from "@material-ui/core/Typography";
// import { ExecutionResult } from "graphql";
// import React, { useState } from "react";
// import { Project, UpdateApplicantProjectsMutation } from "../../../generated/graphqlTypes";
// import { validatedLink } from "../../../utils/utils";
// import BoxLayout from "../../BoxLayout";
// import HeaderWithActions from "../../HeaderWithActions";
// import ProjectsAddModal from "./ProjectsAddModal";
// import ProjectsEditModal from "./ProjectsEditModal";
//
// type ProjectsSectionProps = {
//   projects: Project[];
//   isCurrentUser?: boolean;
//   updateProjects: (
//     projects: Project[]
//   ) => Promise<ExecutionResult<UpdateApplicantProjectsMutation>>;
//   loading: boolean;
// };
//
// const ProjectsSection: React.FC<ProjectsSectionProps> = ({
//   projects,
//   isCurrentUser,
//   updateProjects,
//   loading
// }) => {
//   const [addOpen, setAddOpen] = useState(false);
//   const [editOpen, setEditOpen] = useState(false);
//
//   return (
//     <>
//       <BoxLayout>
//         <HeaderWithActions
//           title="Projects"
//           actions={isCurrentUser && ["add", "edit"]}
//           actionHandlers={[() => setAddOpen(true), () => setEditOpen(true)]}
//         />
//         <Grid container spacing={0}>
//           {projects.map((project, index) => (
//             <Grid container spacing={0} key={index}>
//               <Grid item xs={12} sm={12}>
//                 <Typography variant="subtitle1" color="primary">
//                   <strong>
//                     <a href={validatedLink(project.link)}> {project.name}</a>
//                   </strong>
//                 </Typography>
//               </Grid>
//               <Grid item xs={12} sm={12}>
//                 <Typography variant="subtitle1">{project.description}</Typography>
//               </Grid>
//             </Grid>
//           ))}
//         </Grid>
//       </BoxLayout>
//       <ProjectsAddModal
//         existingProjects={projects}
//         open={addOpen}
//         setOpen={setAddOpen}
//         onSave={updateProjects}
//         loading={loading}
//       />
//       <ProjectsEditModal
//         defaultProjects={projects}
//         open={editOpen}
//         setOpen={setEditOpen}
//         onSave={updateProjects}
//         loading={loading}
//       />
//     </>
//   );
// };
//
// export default ProjectsSection;
