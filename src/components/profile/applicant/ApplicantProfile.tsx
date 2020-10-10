import { useMutation } from "@apollo/react-hooks";
import { Divider, Grid } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import React, { useState } from "react";

import { UPDATE_APPLICANT_SKILLS } from "../../../apollo/operations/applicantOperations";
import { AuthUser } from "../../../contexts/AuthUserContext";
import {
  Applicant,
  UpdateApplicantSkillsMutation,
  UpdateApplicantSkillsMutationVariables
} from "../../../generated/graphqlTypes";
import SkillsSection from "../../SkillsSection";
import CompleteProfile from "../CompleteProfile";
import GeneralUserInfo from "../GeneralUserInfo";
import MatchingQuestionnaire from "../MatchingQuestionnaire";
import EducationSection from "./EducationSection";
import ExperiencesSection from "./ExperiencesSection";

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

  const handleSkillUpdate = (skills: string[]) => {
    return updateSkills({
      variables: {
        id: uid,
        skills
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
          <ExperiencesSection experiences={applicant.experience} isCurrentUser={isCurrentUser} />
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
