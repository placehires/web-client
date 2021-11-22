import { Avatar, Divider } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import { Link as GLink } from "gatsby";
import { startCase } from "lodash";
import React from "react";
import { getCompanyAvatarURL } from "../../constants/general";
import { PREVIEW_AVATAR_DIMENSIONS } from "../../constants/styles";
import { Application, ApplicationStatus, Job } from "../../generated/graphqlTypes";
import { formatDistanceToNowWithoutApproximation } from "../../utils/utils";

const applicationStatusToText: Record<string, string> = {
  [ApplicationStatus.UNDER_REVIEW]: "Applied"
};

type ApplicantJobPreviewProps = {
  job: Job;
  withDivider?: boolean;
  onClick?: () => void;
  applicationInfo?: Pick<Application, "status" | "updatedAt">;
};

const ApplicantJobPreview: React.FC<ApplicantJobPreviewProps> = ({
  job,
  withDivider,
  onClick,
  applicationInfo
}) => {
  const classes = useStyles({ applicationInfo });

  const companyLinkProps = {
    component: GLink,
    to: `/app/companies/${job.company._id}`
  };

  return (
    <>
      <div className={classes.wrapper} onClick={onClick}>
        <Avatar
          src={getCompanyAvatarURL(job.company.avatarURL)}
          className={classes.avatar}
          variant="square"
          {...companyLinkProps}
        />
        <div className={classes.mainInfo}>
          <Typography variant="h6" className={classes.position}>
            {job.position.name}
          </Typography>
          <div>
            <Typography color="textSecondary" display="inline">
              {job.company.name}
            </Typography>
          </div>
          <Typography color="textSecondary">{job.location}</Typography>
          {applicationInfo && (
            <Typography
              color="textSecondary"
              className={classes.applicationInfo}
              variant="subtitle2"
            >
              {startCase(
                applicationStatusToText[applicationInfo.status] ||
                  applicationInfo.status.toLowerCase()
              )}{" "}
              {formatDistanceToNowWithoutApproximation(new Date(applicationInfo.updatedAt), {
                addSuffix: true
              })}
            </Typography>
          )}
        </div>
      </div>
      {withDivider && <Divider variant="fullWidth" className={classes.divider} />}
    </>
  );
};

const useStyles = makeStyles<Theme, Pick<ApplicantJobPreviewProps, "applicationInfo">>(
  (theme: Theme) => ({
    wrapper: {
      display: "flex",
      cursor: "pointer",
      "& :hover": {
        "& $position": {
          textDecoration: "underline"
        }
      }
    },
    avatar: {
      ...PREVIEW_AVATAR_DIMENSIONS
    },
    mainInfo: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      marginLeft: theme.spacing(2)
    },
    position: {},
    applicationInfo: {
      marginTop: theme.spacing(1)
    },
    divider: {
      margin: theme.spacing(3, 0)
    }
  })
);

export default ApplicantJobPreview;
