import { Grid } from "@mui/material";
import React from "react";
import { AuthUser } from "../../../contexts/AuthUserContext";
import { useUpdateApplicantSkillsMutation } from "../../../generated/graphqlHooks";
import { Applicant } from "../../../generated/graphqlTypes";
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

/* TODO: state for hiding complete profile based on needs */
const ApplicantProfile: React.FC<ApplicantProfileProps> = ({ uid, user, applicant }) => {
  const isCurrentUser = user.uid == uid;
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
      <Grid container spacing={3}>
        <Grid item sm={4} xs={12}>
          <GeneralUserInfo
            info={applicant}
            isCurrentUser={isCurrentUser}
            education={applicant.education.slice().reverse()}
          />
        </Grid>
        <Grid item sm={8} xs={12}>
          <FileSection isCurrentUser={isCurrentUser} resumeUrl={applicant.resumeURL} />
          <ExperiencesSection experiences={applicant.experience} isCurrentUser={isCurrentUser} />
          {isCurrentUser && (
            <EducationSection
              education={applicant.education.slice().reverse()}
              isCurrentUser={isCurrentUser}
            />
          )}
          <CertificationsSection
            certifications={applicant.certifications || []}
            isCurrentUser={isCurrentUser}
          />
          <SkillsSection
            skills={applicant.skills}
            isCurrentUser={isCurrentUser}
            updateSkills={handleSkillsUpdate}
          />
        </Grid>
      </Grid>
      {/*{isCurrentUser && !completeProfile && <CompleteProfile info={applicant} />}*/}
    </>
  );
};

export default ApplicantProfile;
