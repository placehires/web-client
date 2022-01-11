import { findSelectedOptions, makeStyles } from "@matchii-dev/react-component-library";
import { EditOutlined, LocationOnOutlined, MailOutline } from "@mui/icons-material";
import { Avatar, Chip, Divider, IconButton, Tooltip, Typography } from "@mui/material";
import { Box } from "@mui/system";
import React, { useRef, useState } from "react";
import { useQuestionnaireResultProgressQuery } from "../../generated/graphqlHooks";
import { Applicant } from "../../generated/graphqlTypes";
import { useIsCurrentUser } from "../../hooks/authHooks";
import { useModalState } from "../../hooks/dialogHooks";
import { useIndustryPositions } from "../../hooks/positionHooks";
import { handleImagePreview } from "../../utils/inputUtils";
import SectionWithHoverEdit from "../SectionWithHoverEdit";
import JobPreferencesModal from "./applicant/JobPreferencesModal";

type AvatarIntroProps = {
  avatarURL: string;
  setAvatar?: (image: File) => void;
  variant?: "rounded" | "square"; // Defaults to circle
  setEditModal?: (open: boolean) => void;
  setOpenAbout?: (open: boolean) => void;
  applicant?: Applicant;
  title?: string;
  location?: string;
  headline?: string;
  about?: string;
  education?: any[];
};

const AvatarIntro: React.FC<AvatarIntroProps> = ({
  avatarURL,
  setAvatar,
  variant,
  setEditModal,
  applicant,
  title,
  location,
  about,
  setOpenAbout
}) => {
  const { jobPreferences, industryId } = applicant || {};
  const isCurrentUser = useIsCurrentUser(applicant?._id);
  const { data: positionsData, loading: loadingPositions } = useIndustryPositions(
    industryId,
    !isCurrentUser
  );
  const { data: progressData } = useQuestionnaireResultProgressQuery({ skip: !isCurrentUser });
  const [avatarPreview, setAvatarPreview] = useState(null);
  const avatarInput = useRef(null);
  const [jobPrefOpen, openJobPref, closeJobPref] = useModalState();
  const canEditJobPreferences = progressData && progressData.questionnaireResultProgress === 100;

  const { classes } = useStyles({ setAvatar, avatarURL, isCurrentUser });

  const handleClick = () => setAvatar && avatarInput.current.click();

  return (
    <div className={classes.root}>
      <IconButton
        sx={{
          position: "absolute",
          right: "-1rem",
          top: "-1rem",
          display: isCurrentUser ? "block" : "none"
        }}
        onClick={() => setEditModal(true)}
      >
        <EditOutlined sx={{ color: "primary.contrastText" }} />
      </IconButton>
      <Avatar
        className={classes.avatar}
        src={avatarPreview || avatarURL}
        variant={variant}
        onClick={handleClick}
      />
      <input
        hidden
        ref={avatarInput}
        type="file"
        accept="image/*"
        onChange={(e) => handleImagePreview(e.target.files[0], setAvatar, setAvatarPreview)}
      />
      {!setAvatar && (
        <div className={classes.infoWrapper}>
          <Typography variant="h4" gutterBottom>
            {title}
          </Typography>
          <Box display="flex" justifyContent="center" alignItems="center" mb={4}>
            <LocationOnOutlined fontSize="small" sx={{ mr: 0.5, color: "text.secondary" }} />
            <Typography>{location}</Typography>
          </Box>
          <SectionWithHoverEdit
            onIconClick={() => {
              setOpenAbout(true);
            }}
            hideEdit={!isCurrentUser}
            hoverIconClassName={classes.editIcon}
          >
            <Typography variant="h4" color="primary" gutterBottom>
              About
            </Typography>
          </SectionWithHoverEdit>
          <Typography>{about || ""}</Typography>

          <Divider sx={{ bgcolor: "secondary.main", my: 4 }} />

          <SectionWithHoverEdit
            onIconClick={openJobPref}
            hideEdit={!isCurrentUser || !canEditJobPreferences}
            hoverIconClassName={classes.editIcon}
          >
            <Tooltip
              title={
                !isCurrentUser || canEditJobPreferences
                  ? ""
                  : "Complete the questionnaire first before updating job preferences"
              }
            >
              <Typography variant="h4" color="primary" mb={jobPreferences?.seeking ? 2 : 3}>
                {jobPreferences?.seeking ? "Currently Seeking" : "Not Seeking"}
              </Typography>
            </Tooltip>
          </SectionWithHoverEdit>

          {jobPreferences?.seeking && (
            <Box display="flex" justifyContent="center" alignItems="center" flexWrap="wrap" mb={3}>
              {findSelectedOptions(
                jobPreferences?.positionsIds,
                positionsData?.positions,
                "_id"
              ).map((pos) => (
                <Chip variant="outlined" label={pos.name} key={pos._id} sx={{ m: 0.5 }} />
              ))}
            </Box>
          )}

          {applicant.email && (
            <>
              <Divider sx={{ bgcolor: "secondary.main", my: 0.5 }} />
              <Box display="flex" justifyContent="center" alignItems="center">
                <MailOutline fontSize="small" sx={{ mr: 1, color: "text.secondary" }} />
                <Typography>{applicant.email.toLowerCase()}</Typography>
              </Box>
            </>
          )}
          {/*Phone number*/}
          {/*<Box display="flex" justifyContent="center" alignItems="center" mb={4}>*/}
          {/*  <CallOutlined fontSize="small" sx={{ mr: "0.5rem", color: "text.secondary" }} />*/}
          {/*  <Typography>+1 234 476890 90</Typography>*/}
          {/*</Box>*/}
        </div>
      )}
      <JobPreferencesModal
        defaultJobPreferences={jobPreferences}
        open={jobPrefOpen}
        onClose={closeJobPref}
        positions={positionsData?.positions}
        loadingPositions={loadingPositions}
      />
    </div>
  );
};

const useStyles = makeStyles<Partial<AvatarIntroProps & { isCurrentUser: boolean }>>()((theme) => ({
  root: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    width: "100%"
  },
  avatar: {
    position: "relative",
    cursor: "pointer",
    width: 120,
    height: 120,
    boxShadow: "0px 4px 14px rgba(0, 0, 0, 0.15)"
  },
  infoWrapper: {
    width: "100%",
    marginTop: theme.spacing(2)
  },
  headline: {
    paddingTop: theme.spacing(2)
  },
  jobPreferencesWrapper: {
    padding: theme.spacing(2),
    backgroundColor: "#4A148B0A"
  },
  editIcon: {
    position: "absolute",
    right: -11
  }
}));

export default AvatarIntro;
