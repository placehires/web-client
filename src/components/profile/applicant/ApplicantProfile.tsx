import { useMutation } from "@apollo/client";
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
import FileSection from "../FilesSection";
import GeneralUserInfo from "../GeneralUserInfo";
import EducationSection from "./EducationSection";
import ExperiencesSection from "./ExperiencesSection";

type ApplicantProfileProps = {
  uid: string;
  user: AuthUser;
  applicant: Applicant;
};

const ApplicantProfile: React.FC<ApplicantProfileProps> = ({ uid, user, applicant }) => {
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
      {completeProfileHidden ? null : (
        <CompleteProfile info={applicant} isCurrentUser={isCurrentUser} />
      )}
      <GeneralUserInfo info={applicant} isCurrentUser={isCurrentUser} />
      <FileSection isCurrentUser={isCurrentUser} resumeUrl={applicant.resumeURL} />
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
    </>
  );
};

export default ApplicantProfile;
