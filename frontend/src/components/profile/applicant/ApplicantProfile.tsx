import React, { useState } from "react";
import { useMutation } from "@apollo/react-hooks";
import { Grid, Divider } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import GeneralUserInfo from "../GeneralUserInfo";
import SkillsSection from "../../SkillsSection";
import ExperiencesSection from "./ExperiencesSection";
import {
  UPDATE_APPLICANT_SKILLS,
  UPDATE_APPLICANT_EXPERIENCES
} from "../../../apollo/operations/applicantOperations";
import {
  Applicant,
  Experience,
  UpdateApplicantExperiencesMutation,
  UpdateApplicantExperiencesMutationVariables,
  UpdateApplicantSkillsMutation,
  UpdateApplicantSkillsMutationVariables
} from "../../../generated/graphqlTypes";
import { AuthUser } from "../../../contexts/AuthUserContext";
import CompleteProfile from "../CompleteProfile";
import MatchingQuestionnaire from "../MatchingQuestionnaire";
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
  ); /* TODO: state for hiding complete profile based on needs */
  const [updateSkills, { loading: loadingSkills }] = useMutation<
    UpdateApplicantSkillsMutation,
    UpdateApplicantSkillsMutationVariables
  >(UPDATE_APPLICANT_SKILLS);
  const [updateExperiences, { loading: loadingExperiences }] = useMutation<
    UpdateApplicantExperiencesMutation,
    UpdateApplicantExperiencesMutationVariables
  >(UPDATE_APPLICANT_EXPERIENCES);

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
            education={applicant.education.slice().reverse()}
            isCurrentUser={isCurrentUser}
          />
          <SkillsSection
            skills={applicant.skills.slice().reverse()}
            isCurrentUser={isCurrentUser}
            updateSkills={handleSkillUpdate}
            loading={loadingSkills}
          />
        </Grid>
        <Divider orientation="vertical" flexItem className={classes.divider} />
        <Grid item md={2}>
          <MatchingQuestionnaire value={75} />
        </Grid>
      </Grid>
    </>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  divider: {
    margin: theme.spacing(2)
  }
}));

export default ApplicantProfile;
