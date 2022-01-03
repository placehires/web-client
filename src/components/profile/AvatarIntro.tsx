import { findSelectedOptions, makeStyles } from "@matchii-dev/react-component-library";
import { CallOutlined, EditOutlined, LocationOnOutlined, MailOutline } from "@mui/icons-material";
import { Avatar, Chip, Divider, IconButton, Typography } from "@mui/material";
import { Theme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery/useMediaQuery";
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
  const xsScreen = useMediaQuery((theme: Theme) => theme.breakpoints.down("sm"));
  const [avatarPreview, setAvatarPreview] = useState(null);
  const avatarInput = useRef(null);
  const [jobPrefOpen, openJobPref, closeJobPref] = useModalState();
  const { data: positionsData, loading: loadingPositions } = useIndustryPositions(industryId);
  const isCurrentUser = useIsCurrentUser(applicant?._id);
  const { data: progressData } = useQuestionnaireResultProgressQuery();
  const canEditJobPreferences = progressData && progressData.questionnaireResultProgress === 100;

  const { classes } = useStyles({ setAvatar, avatarURL, isCurrentUser });

  const handleClick = () => setAvatar && avatarInput.current.click();

  return (
    <div className={classes.root}>
      <IconButton
        sx={{ position: "absolute", right: "-1rem", top: "-1rem" }}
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
          <Box display="flex" justifyContent="center" alignItems="center" mb="2rem">
            <LocationOnOutlined fontSize="small" sx={{ mr: "0.25rem", color: "text.secondary" }} />
            <Typography>{location}</Typography>
          </Box>
          <SectionWithHoverEdit
            onIconClick={() => {
              setOpenAbout(true);
            }}
            hideEdit={!isCurrentUser}
          >
            <Typography variant="h4" color="primary" fontWeight={600} gutterBottom>
              About
            </Typography>
          </SectionWithHoverEdit>
          <Typography>{about || ""}</Typography>

          <Divider sx={{ bgcolor: "secondary.main", my: "2rem" }} />

          {/* <Typography variant="h4" color="primary" fontWeight={600} gutterBottom>
            Education
          </Typography>
          {education?.map((item, index) => (
            <Fragment key={item.degree}>
              <Typography gutterBottom>
                {findLabel(EDUCATION_DEGREE_OPTIONS, item.degree)}: {item.field}
              </Typography>
              <Typography fontWeight={500}>{item.institution}</Typography>
              {index < education?.length - 1 && (
                <Divider sx={{ maxWidth: 176, mx: "auto", my: "0.5rem" }} />
              )}
            </Fragment>
          ))}

          <Divider sx={{ bgcolor: "secondary.main", my: "2rem" }} /> */}

          <SectionWithHoverEdit
            onIconClick={() => {
              canEditJobPreferences ? openJobPref() : undefined;
            }}
            hideEdit={!isCurrentUser}
          >
            <Typography variant="h4" color="primary" fontWeight={600} mb="1rem">
              Currently Seeking
            </Typography>
          </SectionWithHoverEdit>
          <Box display="flex" justifyContent="center" alignItems="center" flexWrap="wrap" mb="2rem">
            {findSelectedOptions(jobPreferences?.positionsIds, positionsData?.positions, "_id").map(
              (pos) => (
                <Chip variant="outlined" label={pos.name} key={pos._id} sx={{ m: "0.25rem" }} />
              )
            )}
          </Box>

          <Box display="flex" justifyContent="center" alignItems="center">
            <MailOutline fontSize="small" sx={{ mr: "0.5rem", color: "text.secondary" }} />
            <Typography>{"Jhonderode@gmail.com".toLowerCase()}</Typography>
          </Box>
          <Divider sx={{ bgcolor: "secondary.main", my: "0.25rem" }} />
          <Box display="flex" justifyContent="center" alignItems="center" mb="2rem">
            <CallOutlined fontSize="small" sx={{ mr: "0.5rem", color: "text.secondary" }} />
            <Typography>+1 234 476890 90</Typography>
          </Box>

          {/* {applicant && (
            <>
              <Tooltip
                title={
                  canEditJobPreferences
                    ? ""
                    : "Complete the questionnaire first before updating job preferences"
                }
              >
                <Card
                  className={classes.jobPreferencesWrapper}
                  variant="outlined"
                  onClick={isCurrentUser && canEditJobPreferences ? openJobPref : undefined}
                  style={{
                    cursor: isCurrentUser
                      ? canEditJobPreferences
                        ? "pointer"
                        : "not-allowed"
                      : "unset"
                  }}
                >
                  <Typography variant="h6">
                    {jobPreferences?.seeking ? "Currently seeking" : "Not currently seeking"}
                  </Typography>
                  {jobPreferences?.seeking && (
                    <Typography>
                      {convertListToReadable(
                        findSelectedOptions(
                          jobPreferences?.positionsIds,
                          positionsData?.positions,
                          "_id"
                        ).map((pos) => pos.name)
                      )}{" "}
                      roles
                    </Typography>
                  )}
                </Card>
              </Tooltip>
              <JobPreferencesModal
                defaultJobPreferences={jobPreferences}
                open={jobPrefOpen}
                onClose={closeJobPref}
                positions={positionsData?.positions}
                loadingPositions={loadingPositions}
              />
            </>
          )} */}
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
    flex: 1,
    marginLeft: theme.spacing(1),
    marginTop: theme.spacing(2),
    [theme.breakpoints.only("sm")]: {
      marginLeft: theme.spacing(2)
    },
    [theme.breakpoints.up("md")]: {
      marginLeft: theme.spacing(3)
    }
  },
  headline: {
    paddingTop: theme.spacing(2)
  },
  actionArea: {
    marginTop: theme.spacing(2)
  },
  editIcon: {
    marginRight: theme.spacing(-1)
  },
  editButton: {
    height: 40,
    width: 150
  },
  jobPreferencesWrapper: {
    padding: theme.spacing(2),
    backgroundColor: "#4A148B0A"
  }
}));

export default AvatarIntro;
