import { Avatar, Button, Divider, Link } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import { Link as GLink } from "gatsby";
import ISO6391 from "iso-639-1";
import MUIRichTextEditor from "mui-rte";
import React from "react";
import { employmentTypeToReadable, languageLevelTypeToReadable } from "../../constants/general";
import { COMPANY_AVATAR_DIMENSION } from "../../constants/styles";
import { Application, Company, Job } from "../../generated/graphqlTypes";
import { useUser } from "../../hooks/authHooks";

type JovDetailsProps = {
  job: Omit<
    Job,
    | "_id"
    | "positionId"
    | "companyId"
    | "recruiterId"
    | "skills"
    | "certifications"
    | "filterDeadline"
    | "maxFilteredApplicants"
  >;
  company: Company;
  application?: Application; // TODO: apply actions according to application status
  disableCompanyLink?: boolean;
  withCompanyAvatar?: boolean;
};

const JobDetails: React.FC<JovDetailsProps> = ({
  job,
  company,
  application,
  disableCompanyLink,
  withCompanyAvatar
}) => {
  const classes = useStyles();
  const user = useUser();

  const companyLinkProps = {
    ...(!disableCompanyLink && {
      component: GLink,
      to: `/app/companies/${company._id}`
    })
  };

  return (
    <div>
      {withCompanyAvatar && company.avatarURL && (
        <Avatar
          src={company.avatarURL}
          className={classes.avatar}
          variant="square"
          {...companyLinkProps}
        />
      )}
      <Typography variant="h5" gutterBottom>
        {job.position.name}
      </Typography>
      <Link color="textSecondary" underline="hover" {...companyLinkProps}>
        {company.name}
      </Link>
      <Typography color="textSecondary">{employmentTypeToReadable(job.employmentType)}</Typography>
      <Typography color="textSecondary">{job.location}</Typography>
      {application && application.applicantId === user.uid && (
        <div className={classes.actionArea}>
          <Button color="primary" variant="contained" className={classes.primaryAction}>
            Apply
          </Button>
          <Button color="primary" variant="outlined">
            Discard
          </Button>
        </div>
      )}
      <Divider className={classes.headerDivider} />

      <Typography variant="h6" gutterBottom>
        <strong>Description</strong>
      </Typography>
      <MUIRichTextEditor readOnly defaultValue={job.description} controls={[]} />
      {job.yearsOfExperience && (
        <>
          <Typography variant="h6" gutterBottom>
            <strong>Years of experience</strong>
          </Typography>
          <Typography gutterBottom>
            From {job.yearsOfExperience[0]} to {job.yearsOfExperience[1]} years
          </Typography>
        </>
      )}
      {job.yearsOfExperience && (
        <>
          <Typography variant="h6" gutterBottom>
            <strong>Salary (per hour)</strong>
          </Typography>
          <Typography gutterBottom>
            From ${job.salary[0]} to ${job.salary[1]} an hour
          </Typography>
        </>
      )}
      {job.language && (
        <>
          <Typography variant="h6" gutterBottom>
            <strong>Language:</strong>
          </Typography>
          <Typography gutterBottom>{ISO6391.getName(job.language)}</Typography>
          <Typography variant="h6" gutterBottom>
            <strong>Language Proficiency:</strong>
          </Typography>
          <Typography gutterBottom>{languageLevelTypeToReadable(job.languageLevel)}</Typography>
        </>
      )}
    </div>
  );
};

const avatarRatio = 4 / 5;

const useStyles = makeStyles((theme: Theme) => ({
  avatar: {
    height: avatarRatio * COMPANY_AVATAR_DIMENSION,
    width: avatarRatio * COMPANY_AVATAR_DIMENSION,
    marginBottom: theme.spacing(2)
  },
  actionArea: {
    marginTop: theme.spacing(1),
    display: "flex"
  },
  primaryAction: {
    marginRight: theme.spacing(2)
  },
  headerDivider: {
    margin: theme.spacing(2, 0)
  }
}));

export default JobDetails;
