import React, { useState } from "react";
import { AuthUser } from "../../../contexts/AuthUserContext";
import { useUpdateApplicantSkillsMutation } from "../../../generated/graphqlHooks";
import { Applicant } from "../../../generated/graphqlTypes";
import CompleteProfile from "../CompleteProfile";
import FileSection from "../FilesSection";
import GeneralUserInfo from "../GeneralUserInfo";
import CertificationsSection from "./CertificationsSection";
import EducationSection from "./EducationSection";
import ExperiencesSection from "./ExperiencesSection";
import SkillsSection from "./SkillsSection";

type ApplicantProfileProps = {
  uid: string;
  user: AuthUser;
  applicant: Applicant;
};

const ApplicantProfile: React.FC<ApplicantProfileProps> = ({ uid, user, applicant }) => {
  const isCurrentUser = user.uid == uid;
  const [completeProfile, setCompleteProfile] =
    useState(false); /* TODO: state for hiding complete profile based on needs */
  const [updateSkills] = useUpdateApplicantSkillsMutation();

  const handleSkillsUpdate = (skills: string[]) => {
    return updateSkills({
      variables: {
        skills
      }
    });
  };

  return (
    <>
      {isCurrentUser && !completeProfile && <CompleteProfile info={applicant} />}
      <GeneralUserInfo info={applicant} isCurrentUser={isCurrentUser} />
      <FileSection isCurrentUser={isCurrentUser} resumeUrl={applicant.resumeURL} />
      <ExperiencesSection experiences={applicant.experience} isCurrentUser={isCurrentUser} />
      <EducationSection
        education={applicant.education.slice().reverse()}
        isCurrentUser={isCurrentUser}
      />
      <CertificationsSection
        certifications={applicant.certifications}
        isCurrentUser={isCurrentUser}
      />
      <SkillsSection
        skills={applicant.skills}
        isCurrentUser={isCurrentUser}
        updateSkills={handleSkillsUpdate}
      />
    </>
  );
};

export default ApplicantProfile;
