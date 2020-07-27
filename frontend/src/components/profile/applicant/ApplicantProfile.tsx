import React, { useState } from "react";
import { useMutation } from "@apollo/react-hooks";
import GeneralUserInfo from "../GeneralUserInfo";
import SkillsSection from "../../SkillsSection";
import ExperiencesSection from "./ExperiencesSection";
import {
  UPDATE_APPLICANT_SKILLS,
  UPDATE_APPLICANT_EXPERIENCES,
  UPDATE_APPLICANT_PROJECTS,
  UPDATE_APPLICANT_EDUCATION
} from "../../../apollo/operations/applicantOperations";
import {
  Applicant,
  Experience,
  Education,
  UpdateApplicantExperiencesMutation,
  UpdateApplicantExperiencesMutationVariables,
  UpdateApplicantSkillsMutation,
  UpdateApplicantSkillsMutationVariables,
  UpdateApplicantEducationMutation,
  UpdateApplicantEducationMutationVariables,
  Project
} from "../../../generated/graphqlTypes";
import { AuthUser } from "../../../contexts/AuthUserContext";
import {
  Grid,
  Card,
  CardHeader,
  CardContent,
  Button,
  Typography,
  Divider
} from "@material-ui/core";
import { makeStyles, Theme, createStyles } from "@material-ui/core/styles";
import CompleteProfile from "../CompleteProfile";
import MatchingQuestionaire from "../MatchingQuestionaire";
import EducationSection from "./EducationSection";

type ApplicantProfileProps = {
  uid: string;
  user: AuthUser;
  applicant: Applicant;
};

const ApplicantProfile: React.FC<ApplicantProfileProps> = ({ uid, user, applicant }) => {
  const classes = useStyles();
  const isCurrentUser = user.uid == uid;
  const [completeProfileHidden, setCompleteProfileHidden] = useState(
    false
  ); /* state for hiding complete profile based on needs */
  const [updateSkills, { loading: loadingSkills }] = useMutation<
    UpdateApplicantSkillsMutation,
    UpdateApplicantSkillsMutationVariables
  >(UPDATE_APPLICANT_SKILLS);
  const [updateExperiences, { loading: loadingExperiences }] = useMutation<
    UpdateApplicantExperiencesMutation,
    UpdateApplicantExperiencesMutationVariables
  >(UPDATE_APPLICANT_EXPERIENCES);
  const [updateEducation, { loading: loadingEducations }] = useMutation<
    UpdateApplicantEducationMutation,
    UpdateApplicantEducationMutationVariables
  >(UPDATE_APPLICANT_EDUCATION);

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

  const handleEducationUpdate = (education: Education[]) => {
    return updateEducation({
      variables: {
        id: uid,
        education
      }
    });
  };

  return (
    <>
      <Grid container>
        <Grid item xs={12} md={9}>
          {completeProfileHidden ? null : (
            <CompleteProfile info={applicant} isCurrentUser={isCurrentUser} />
          )}
          <GeneralUserInfo info={applicant} isCurrentUser={isCurrentUser} />
          <ExperiencesSection
            experiences={applicant.experience}
            isCurrentUser={isCurrentUser}
            updateExperiences={handleExperienceUpdate}
            loading={loadingExperiences}
          />
          <EducationSection
            education={applicant.education}
            isCurrentUser={isCurrentUser}
            updateEducation={handleEducationUpdate}
            loading={loadingEducations}
          />
          <SkillsSection
            skills={applicant.skills}
            isCurrentUser={isCurrentUser}
            updateSkills={handleSkillUpdate}
            loading={loadingSkills}
          />
        </Grid>
        <Divider orientation="vertical" flexItem className={classes.divider} />
        <Grid item xs={0} md={2}>
          <MatchingQuestionaire value={75} />
        </Grid>
      </Grid>
    </>
  );
};

const useStyles = makeStyles((theme: Theme) =>
  createStyles({
    divider: {
      margin: "15px"
    }
  })
);

export default ApplicantProfile;
