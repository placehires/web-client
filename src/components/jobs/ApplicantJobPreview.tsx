import { Avatar, Divider, Link } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import { Link as GLink } from "gatsby";
import React from "react";
import { getCompanyAvatarURL } from "../../constants/general";
import { COMPANY_AVATAR_DIMENSIONS } from "../../constants/styles";
import { Job } from "../../generated/graphqlTypes";

type ApplicantJobPreviewProps = {
  job: Job;
  withDivider?: boolean;
  onClick?: () => void;
};

const ApplicantJobPreview: React.FC<ApplicantJobPreviewProps> = ({ job, withDivider, onClick }) => {
  const classes = useStyles();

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
            <Link
              color="textSecondary"
              underline="hover"
              display="inline"
              {...companyLinkProps}
              onClick={(e) => e.stopPropagation()}
            >
              {job.company.name}
            </Link>
          </div>
          <Typography color="textSecondary">{job.location}</Typography>
        </div>
      </div>
      {withDivider && <Divider variant="fullWidth" className={classes.divider} />}
    </>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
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
    ...COMPANY_AVATAR_DIMENSIONS
  },
  mainInfo: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    marginLeft: theme.spacing(2)
  },
  position: {},
  divider: {
    margin: theme.spacing(3, 0)
  }
}));

export default ApplicantJobPreview;
