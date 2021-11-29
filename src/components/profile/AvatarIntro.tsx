import { findSelectedOptions, makeStyles } from "@matchii-dev/react-component-library";
import { Edit } from "@mui/icons-material";
import { Avatar, Button, Card, IconButton, Tooltip, Typography } from "@mui/material";
import { Theme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery/useMediaQuery";
import React, { useRef, useState } from "react";
import { useQuestionnaireResultProgressQuery } from "../../generated/graphqlHooks";
import { Applicant } from "../../generated/graphqlTypes";
import { useIsCurrentUser } from "../../hooks/authHooks";
import { useModalState } from "../../hooks/dialogHooks";
import { useIndustryPositions } from "../../hooks/positionHooks";
import { handleImagePreview } from "../../utils/inputUtils";
import { convertListToReadable } from "../../utils/utils";
import JobPreferencesModal from "./applicant/JobPreferencesModal";

type AvatarIntroProps = {
  avatarURL: string;
  setAvatar?: (image: File) => void;
  variant?: "rounded" | "square"; // Defaults to circle
  setEditModal?: (open: boolean) => void;
  applicant?: Applicant;
  title?: string;
  location?: string;
  headline?: string;
};

const AvatarIntro: React.FC<AvatarIntroProps> = ({
  avatarURL,
  setAvatar,
  variant,
  setEditModal,
  applicant,
  title,
  location,
  headline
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
    <div className={classes.header}>
      <IconButton className={classes.avatarWrapper} onClick={handleClick} size="large">
        <Avatar src={avatarPreview || avatarURL} className={classes.avatar} variant={variant} />
      </IconButton>
      <input
        hidden
        ref={avatarInput}
        type="file"
        accept="image/*"
        onChange={(e) => handleImagePreview(e.target.files[0], setAvatar, setAvatarPreview)}
      />
      {!setAvatar && (
        <div className={classes.infoWrapper}>
          <Typography variant="h4">{title}</Typography>
          <Typography color="textSecondary">{location}</Typography>
          <Typography gutterBottom className={classes.headline}>
            {headline || ""}
          </Typography>
          {applicant && (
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
          )}
        </div>
      )}
      {setEditModal && (
        <div className={classes.actionArea}>
          {xsScreen ? (
            <IconButton
              onClick={() => setEditModal(true)}
              className={classes.editIcon}
              size="large"
            >
              <Edit color="primary" />
            </IconButton>
          ) : (
            <Button
              variant="contained"
              color="primary"
              onClick={() => setEditModal(true)}
              className={classes.editButton}
            >
              Edit Profile
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

const useStyles = makeStyles<Partial<AvatarIntroProps & { isCurrentUser: boolean }>>()(
  (theme, props) => ({
    header: {
      position: "relative",
      display: "flex",
      width: "100%",
      justifyContent: "center"
    },
    avatarWrapper: {
      padding: 0,
      position: "relative",
      alignSelf: "center",
      "&:hover": {
        opacity: props.setAvatar && 0.9
      }
    },
    avatar: {
      width: 150,
      height: 150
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
  })
);

export default AvatarIntro;
