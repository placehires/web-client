import React from "react";
import { useMutation } from "@apollo/react-hooks";
import GeneralUserInfo from "../GeneralUserInfo";
import SkillsSection from "../../SkillsSection";
import ExperiencesSection from "./ExperiencesSection";
import {
  UPDATE_SKILLS,
  UPDATE_EXPERIENCES
} from "../../../apollo/operations/applicantOperations";

type ApplicantProfileProps = {
  uid: string;
  user: any;
  applicant: any;
};

const ApplicantProfile: React.FC<ApplicantProfileProps> = ({
  uid,
  user,
  applicant
}) => {
  const isCurrentUser = user.uid == uid;
  const [updateSkills, { loading: loadingSkills }] = useMutation(UPDATE_SKILLS);
  const [updateExperiences, { loading: loadingExperiences }] = useMutation(
    UPDATE_EXPERIENCES
  );

  const handleSkillUpdate = (skills: string[]) => {
    return updateSkills({
      variables: {
        id: uid,
        skills
      }
    });
  };

  const handleExperienceUpdate = (experience: any[]) => {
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
