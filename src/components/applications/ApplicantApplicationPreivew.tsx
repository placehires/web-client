import { Avatar, Box, IconButton } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import CloseIcon from "@material-ui/icons/Close";
import { Link } from "gatsby";
import React from "react";
import { APPLICANT_APPLICATION_STATUS_OPTIONS } from "../../constants/general";
import {
  useRemoveApplicationMutation,
  useSendApplicationMutation
} from "../../generated/graphqlHooks";
import {
  ApplicantApplicationsDocument,
  Application,
  ApplicationStatus
} from "../../generated/graphqlTypes";
import { alertSuccess } from "../../services/notificationService";
import { updateCacheAfterRemove } from "../../utils/graphql";
import { findLabel } from "../../utils/utils";
import BoxLayout from "../BoxLayout";
import ExtendedButton from "../ExtendedButton";

type ApplicationPreviewProps = {
  application: Pick<Application, "_id" | "status" | "job">;
};

const ApplicationPreview: React.FC<ApplicationPreviewProps> = ({
  application: {
    _id,
    status,
    job: { _id: jobId, positionId, location, company }
  }
}) => {
  const applied = status != ApplicationStatus.CREATED;
  const classes = useStyles({ applied });
  const [applyToJob, { loading }] = useSendApplicationMutation();
  const [removeApplication] = useRemoveApplicationMutation();

  const handleApply = async () => {
    await applyToJob({ variables: { id: _id } });
    alertSuccess("You applied to the job!");
  };

  const handleRemove = async () => {
    await removeApplication({
      variables: { id: _id },
      update: (cache) => {
        updateCacheAfterRemove(cache, ApplicantApplicationsDocument, _id);
      }
    });
  };

  return (
    <BoxLayout>
      <Box display="flex">
        <Avatar
          src={company.avatarURL}
          className={classes.avatar}
          variant="square"
          component={Link}
          to={`/app/companies/${company._id}`}
        />
        <div className={classes.mainInfo}>
          <Typography
            variant="h6"
            className={classes.position}
            component={Link}
            to={`/app/jobs/${jobId}`}
          >
            {positionId}
          </Typography>
          <Typography variant="subtitle1">{company.name}</Typography>
          <Typography variant="subtitle2" className={classes.location}>
            {location}
          </Typography>
          <Typography variant="body1">
            {findLabel(APPLICANT_APPLICATION_STATUS_OPTIONS, status)}
          </Typography>
        </div>
        <div>
          <ExtendedButton
            variant="contained"
            className={classes.applyButton}
            color="primary"
            loading={loading}
            onClick={handleApply}
          >
            Apply
          </ExtendedButton>
          <IconButton className={classes.closeButton} onClick={handleRemove}>
            <CloseIcon />
          </IconButton>
        </div>
      </Box>
    </BoxLayout>
  );
};

type StyleProps = {
  applied: boolean;
};

const useStyles = makeStyles<Theme, StyleProps>((theme: Theme) => ({
  avatar: {
    width: 140,
    height: 140
  },
  mainInfo: {
    display: "flex",
    flexDirection: "column",
    flex: 1,
    marginLeft: theme.spacing(2)
  },
  position: {
    fontWeight: 600,
    color: "inherit",
    textDecoration: "none"
  },
  location: {
    flex: 1
  },
  applyButton: (props) => ({
    marginRight: theme.spacing(1),
    display: props.applied ? "none" : "inline-flex"
  }),
  closeButton: (props) => ({
    display: props.applied ? "none" : "inline-flex"
  })
}));

export default ApplicationPreview;
