import React from "react";
import { useMutation } from "@apollo/react-hooks";
import GeneralUserInfo from "../GeneralUserInfo";
import SkillsSection from "../../SkillsSection";
import ExperiencesSection from "./ExperiencesSection";
import {
  UPDATE_APPLICANT_SKILLS,
  UPDATE_APPLICANT_EXPERIENCES,
  UPDATE_APPLICANT_PROJECTS
} from "../../../apollo/operations/applicantOperations";
import {
  Applicant,
  Experience,
  UpdateApplicantExperiencesMutation,
  UpdateApplicantExperiencesMutationVariables,
  UpdateApplicantSkillsMutation,
  UpdateApplicantSkillsMutationVariables,
  UpdateApplicantProjectsMutation,
  UpdateApplicantProjectsMutationVariables,
  Project
} from "../../../generated/graphqlTypes";
import { AuthUser } from "../../../contexts/AuthUserContext";
import { Grid, Card, CardHeader, CardContent, Button, Typography, Divider} from "@material-ui/core";
import { makeStyles, Theme, createStyles } from "@material-ui/core/styles";
import ProjectsSection from "./ProjectsSection";
import CompleteProfile from "../CompleteProfile";


type ApplicantProfileProps = {
  uid: string;
  user: AuthUser;
  applicant: Applicant;
};

const ApplicantProfile: React.FC<ApplicantProfileProps> = ({ uid, user, applicant }) => {
  const classes = useStyles();
  const isCurrentUser = user.uid == uid;
  const [updateSkills, { loading: loadingSkills }] = useMutation<
    UpdateApplicantSkillsMutation,
    UpdateApplicantSkillsMutationVariables
  >(UPDATE_APPLICANT_SKILLS);
  const [updateExperiences, { loading: loadingExperiences }] = useMutation<
    UpdateApplicantExperiencesMutation,
    UpdateApplicantExperiencesMutationVariables
  >(UPDATE_APPLICANT_EXPERIENCES);
  const [updateProjects, { loading: loadingProjects}] = useMutation<
    UpdateApplicantProjectsMutation,
    UpdateApplicantProjectsMutationVariables
  >(UPDATE_APPLICANT_PROJECTS)

  const handleSkillUpdate = (skills: string[]) => {
    return updateSkills({
      variables: {
        id: uid,
        skills
      }
    });
  };

  const handleExperienceUpdate = (experience: Experience[]) => {
    return updateExperiences({
      variables: {
        id: uid,
        experience
      }
    });
  };
  
  const handleProjectUpdate = (projects: Project[]) =>{
    return updateProjects({
      variables: {
        id: uid,
        projects
      }
    });
  };

  return (
    <><Grid container>
        <Grid item sm={9}>
          <CompleteProfile info={applicant} isCurrentUser={isCurrentUser}/>
          <GeneralUserInfo info={applicant} isCurrentUser={isCurrentUser} />
          <ExperiencesSection
            experiences={applicant.experience}
            isCurrentUser={isCurrentUser}
            updateExperiences={handleExperienceUpdate}
            loading={loadingExperiences}
          />
          <SkillsSection
            skills={applicant.skills}
            isCurrentUser={isCurrentUser}
            updateSkills={handleSkillUpdate}
            loading={loadingSkills}
          />
          <ProjectsSection
            projects= {applicant.projects}
            isCurrentUser={isCurrentUser}
            updateProjects={handleProjectUpdate}
            loading={loadingProjects}
          />
        </Grid>
        <Divider orientation="vertical" flexItem className={classes.divider}/>
        <Grid item sm={2}>
          <Card>
            <CardHeader title="Matching Questionaire" maxWidth={600}/>
            <CardContent> 
              <Typography> Complete the Questionaire for accurate matchings </Typography>
              <Button variant="contained" > Continue </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </>
  );
};

const useStyles = makeStyles((theme: Theme) =>
  createStyles({
    divider: {
      margin: '15px'
    }
  })
);

export default ApplicantProfile;
