import React from "react";
import Typography from "@material-ui/core/Typography";
import { useMutation } from "@apollo/react-hooks";
import { Avatar, Box, IconButton } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import CloseIcon from "@material-ui/icons/Close";
import { Link } from "gatsby";
import BoxLayout from "../BoxLayout";
import {
  APPLICANT_APPLICATIONS,
  REMOVE_APPLICATION,
  SEND_APPLICATION
} from "../../apollo/operations/applicationOperations";
import {
  APPLICANT_APPLICATION_STATUS_OPTIONS,
  APPLICATION_STATUS_VALUES
} from "../../utils/constants";
import { findLabel, updateCacheAfterDelete } from "../../utils/utils";
import LoadingButton from "../LoadingButton";
import { alertSuccess } from "../../services/notificationService";
import {
  Application,
  RemoveApplicationMutation,
  RemoveApplicationMutationVariables,
  SendApplicationMutation,
  SendApplicationMutationVariables
} from "../../generated/graphqlTypes";

type ApplicationPreviewProps = {
  application: Application;
};

const ApplicationPreview: React.FC<ApplicationPreviewProps> = ({
  application: {
    id,
    status,
    job: { id: jobId, position, location, company }
  }
}) => {
  const applied = status != APPLICATION_STATUS_VALUES.CREATED;
  const classes = useStyles({ applied });
  const [applyToJob, { loading }] = useMutation<
    SendApplicationMutation,
    SendApplicationMutationVariables
  >(SEND_APPLICATION);
  const [removeApplication] = useMutation<
    RemoveApplicationMutation,
    RemoveApplicationMutationVariables
  >(REMOVE_APPLICATION);

  const handleApply = async () => {
    await applyToJob({ variables: { id } });
    alertSuccess("You applied to the job!");
  };

  const handleRemove = async () => {
    await removeApplication({
      variables: { id },
      update: (cache) => {
        updateCacheAfterDelete(cache, APPLICANT_APPLICATIONS, "applicantApplications", id);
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
          to={`/app/companies/${company.id}`}
        />
        <div className={classes.mainInfo}>
          <Typography
            variant="h6"
            className={classes.position}
            component={Link}
            to={`/app/jobs/${jobId}`}
          >
            {position}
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
          <LoadingButton
            variant="contained"
            className={classes.applyButton}
            color="primary"
            loading={loading}
            onClick={handleApply}
          >
            Apply
          </LoadingButton>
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
    flexGrow: 1,
    marginLeft: theme.spacing(2)
  },
  position: {
    fontWeight: 600,
    color: "inherit",
    textDecoration: "none"
  },
  location: {
    flexGrow: 1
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
