import React from "react";
import { useMutation } from "@apollo/react-hooks";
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

type ApplicantProfileProps = {
  uid: string;
  user: AuthUser;
  applicant: Applicant;
};

const ApplicantProfile: React.FC<ApplicantProfileProps> = ({ uid, user, applicant }) => {
  const isCurrentUser = user.uid == uid;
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
    </>
  );
};

export default ApplicantProfile;
