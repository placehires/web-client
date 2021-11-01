import {
  alertSuccess,
  updateCacheAfterRemove,
  useConfirm
} from "@matchii-dev/react-component-library";
import { Avatar, Button, ButtonProps, Divider, Link } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import { Link as GLink } from "gatsby";
import ISO6391 from "iso-639-1";
import MUIRichTextEditor from "mui-rte";
import React from "react";
import { employmentTypeToReadable, languageLevelTypeToReadable } from "../../constants/general";
import { PREVIEW_AVATAR_DIMENSION } from "../../constants/styles";
import {
  useConfirmInterestInJobMutation,
  useRemoveApplicationMutation,
  useShowInterestInJobMutation
} from "../../generated/graphqlHooks";
import {
  ApplicantApplicationDocument,
  ApplicantCreatedApplicationsDocument,
  ApplicantViewableApplicationsDocument,
  Application,
  ApplicationStatus,
  Company,
  Job
} from "../../generated/graphqlTypes";
import { useUser } from "../../hooks/authHooks";

type JobDetailsProps = {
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

const JobDetails: React.FC<JobDetailsProps> = ({
  job,
  company,
  application,
  disableCompanyLink,
  withCompanyAvatar
}) => {
  const classes = useStyles();
  const user = useUser();
  const mutationVariables = {
    variables: {
      id: application?._id
    }
  };
  const [showInterestInJob] = useShowInterestInJobMutation({
    ...mutationVariables,
    update: (cache) => {
      updateCacheAfterRemove(cache, ApplicantCreatedApplicationsDocument, application._id);
    }
  });
  const [confirmInterestInJob] = useConfirmInterestInJobMutation(mutationVariables);
  const [removeApplication] = useRemoveApplicationMutation({
    ...mutationVariables,
    refetchQueries: [
      ApplicantCreatedApplicationsDocument,
      ApplicantViewableApplicationsDocument,
      ApplicantApplicationDocument
    ]
  });

  const confirmDiscard = useConfirm({
    title: "Confirm discard",
    text: "Are you sure you want discard this job? You will not be able to apply to this job after discarding it."
  });

  const primaryButtonMap: Record<string, Partial<ButtonProps>> = {
    [ApplicationStatus.CREATED]: {
      children: "I'm Interested",
      onClick: () => {
        showInterestInJob().then(() =>
          alertSuccess(
            "You've shown interest in this job. This job will appear under applications if you get matched with it"
          )
        );
      }
    },
    [ApplicationStatus.MATCHED]: {
      children: "Apply",
      onClick: () => confirmInterestInJob().then(() => alertSuccess("You've applied to this job."))
    },
    [ApplicationStatus.INTERESTED]: {
      children: "Showed Interest",
      disabled: true
    },
    [ApplicationStatus.UNDER_REVIEW]: {
      children: "Applied",
      disabled: true
    }
  };

  const statusesWithDiscardButton = [ApplicationStatus.CREATED, ApplicationStatus.MATCHED];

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
      {application &&
        application.applicantId === user.uid &&
        Object.keys(primaryButtonMap).includes(application.status) && (
          <div className={classes.actionArea}>
            <Button
              color="primary"
              variant="contained"
              className={classes.primaryAction}
              {...primaryButtonMap[application.status]}
            />
            {statusesWithDiscardButton.includes(application.status) && (
              <Button
                color="primary"
                variant="outlined"
                onClick={() => {
                  confirmDiscard(removeApplication);
                }}
              >
                Discard
              </Button>
            )}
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
    height: avatarRatio * PREVIEW_AVATAR_DIMENSION,
    width: avatarRatio * PREVIEW_AVATAR_DIMENSION,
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
