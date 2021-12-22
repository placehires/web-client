import { AccessTimeOutlined, LocationOnOutlined, StorefrontOutlined } from "@mui/icons-material";
import { Box, Card, Divider } from "@mui/material";
import Typography from "@mui/material/Typography";
import { startCase } from "lodash";
import React from "react";
import { Application, ApplicationStatus, Job } from "../../generated/graphqlTypes";
import { formatDistanceToNowWithoutApproximation } from "../../utils/utils";

const applicationStatusToText: Record<string, string> = {
  [ApplicationStatus.UNDER_REVIEW]: "Applied"
};

type ApplicantJobPreviewProps = {
  job: Job;
  isSelected?: boolean;
  onClick?: () => void;
  applicationInfo?: Pick<Application, "status" | "updatedAt">;
};

const ApplicantJobPreview: React.FC<ApplicantJobPreviewProps> = ({
  job,
  onClick,
  applicationInfo,
  isSelected
}) => {
  return (
    <Card
      sx={{
        p: "1rem 1.5rem",
        bgcolor: isSelected ? "primary.main" : "background.paper",
        color: isSelected ? "primary.contrastText" : "inherit",
        mb: "1rem",
        cursor: "pointer",
        transition: "background-color 0.2s ease-in-out"
      }}
      onClick={onClick}
    >
      <Typography variant="h5" fontWeight={800} mb="1rem">
        {job.position.name}
      </Typography>
      <Divider sx={{ bgcolor: "primary.contrastText", mb: "1rem", mx: "-1.5rem" }} />
      <Box display="flex" alignItems="center">
        <StorefrontOutlined fontSize="small" sx={{ mr: "0.5rem", color: "inherit" }} />
        <Typography>{job.company.name}</Typography>
      </Box>
      <Box display="flex" alignItems="center" mt="0.5rem">
        <LocationOnOutlined fontSize="small" sx={{ mr: "0.5rem", color: "inherit" }} />
        <Typography>{job.location}</Typography>
      </Box>
      {applicationInfo && (
        <Box display="flex" alignItems="center" mt="0.5rem">
          <AccessTimeOutlined fontSize="small" sx={{ mr: "0.5rem", color: "inherit" }} />
          <Typography>
            {startCase(
              applicationStatusToText[applicationInfo.status] ||
                applicationInfo.status.toLowerCase()
            )}{" "}
            {formatDistanceToNowWithoutApproximation(new Date(applicationInfo.updatedAt), {
              addSuffix: true
            })}
          </Typography>
        </Box>
      )}
    </Card>
  );
};

export default ApplicantJobPreview;
