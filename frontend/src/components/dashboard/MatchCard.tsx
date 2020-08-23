import React from "react";
import { useMutation } from "@apollo/react-hooks";
import { Link } from "gatsby";
import { Avatar, Card, ListItemIcon, Menu, MenuItem, Typography } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import {
  AssignmentTurnedInOutlined,
  Block,
  ChatBubbleOutline,
  ExitToApp,
  ExpandMore,
  Help
} from "@material-ui/icons";
import {
  Application,
  RemoveApplicationMutation,
  RemoveApplicationMutationVariables,
  SendApplicationMutation,
  SendApplicationMutationVariables,
  UpdateApplicationStatusMutation,
  UpdateApplicationStatusMutationVariables
} from "../../generated/graphqlTypes";
import {
  APPLICANT_APPLICATIONS, RECRUITER_APPLICATIONS_BY_STATUS,
  REMOVE_APPLICATION,
  SEND_APPLICATION,
  UPDATE_APPLICATION_STATUS
} from "../../apollo/operations/applicationOperations";
import { alertSuccess } from "../../services/notificationService";
import {updateCacheAfterAdd, updateCacheAfterRemove} from "../../utils/utils";
import LoadingButton from "../LoadingButton";
import { APPLICATION_STATUS_VALUES, RECRUITER_ROLE, APPLICANT_ROLE } from "../../utils/constants";
import { LAYOUT_PADDING } from "../../styles/variables";
import useForceUpdate from "../../hooks/useForceUpdate";

type MatchCardProps = {
  application: Application;
  userRole: string;
  callback?: Function;
};

const MatchCard: React.FC<MatchCardProps> = ({
  application: {
    id,
    status,
    job: { id: jobId, position, location, company },
    applicant
  },
  userRole,
  callback
}) => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [applyToJob, { loading: applyLoading }] = useMutation<
    SendApplicationMutation,
    SendApplicationMutationVariables
  >(SEND_APPLICATION);
  const [removeApplication] = useMutation<
    RemoveApplicationMutation,
    RemoveApplicationMutationVariables
  >(REMOVE_APPLICATION);
  const [updateApplicationStatus, { loading: updateLoading }] = useMutation<
    UpdateApplicationStatusMutation,
    UpdateApplicationStatusMutationVariables
  >(UPDATE_APPLICATION_STATUS);
  const avatarSRC = userRole === APPLICANT_ROLE ? company.avatarURL : applicant.avatarURL;
  const name =
    userRole === APPLICANT_ROLE
      ? company.name
      : applicant.firstName.concat(` ${applicant.lastName}`);
  const loading = updateLoading || applyLoading;
  const classes = useStyles();

  const handleApply = async () => {
    await applyToJob({ variables: { id } });
    alertSuccess("You applied to the job!");
  };

  const handleCancel = async () => {
    if (userRole === APPLICANT_ROLE) {
      await removeApplication({
        variables: { id },
        update: (cache) => {
          updateCacheAfterRemove(cache, APPLICANT_APPLICATIONS, id);
        }
      });
      alertSuccess("Your match was cancelled.");
    } else {
      await updateApplicationStatus({
        variables: {
          id,
          status: APPLICATION_STATUS_VALUES.NO_LONGER_CONSIDERED
        },
        update: (cache) => {
          updateCacheAfterRemove(cache, RECRUITER_APPLICATIONS_BY_STATUS, id, {status: APPLICATION_STATUS_VALUES.UNDER_REVIEW})
        }
      });
      alertSuccess("Applicant no longer considered.");
    }
  };

  const handleSelectInterview = async () => {
    await updateApplicationStatus({
      variables: {
        id,
        status: APPLICATION_STATUS_VALUES.SELECTED_FOR_INTERVIEW
      },
      update: (cache) => {
        updateCacheAfterRemove(cache, RECRUITER_APPLICATIONS_BY_STATUS, id, {status: APPLICATION_STATUS_VALUES.UNDER_REVIEW});
      }
    });
    alertSuccess("Applicant selected for interview!");
    callback();
  };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Card className={classes.matchCard}>
      <div className={classes.flexCenter}>
        <Help />
        <Avatar src={avatarSRC} />
      </div>
      <div>
        <Typography variant="h6">{name}</Typography>
        <Typography variant="subtitle2">{location}</Typography>
      </div>
      <div>
        <Typography variant="h6">{position}</Typography>
        <Typography variant="subtitle2">Position</Typography>
      </div>
      <div>
        <Typography variant="h6">Internship</Typography>
        <Typography variant="subtitle2">Experience Type</Typography>
      </div>
      <LoadingButton loading={loading} variant="contained" color="primary" onClick={handleClick}>
        Action <ExpandMore />
      </LoadingButton>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        getContentAnchorEl={null}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center"
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "center"
        }}
      >
        {userRole === APPLICANT_ROLE && (
          <MenuItem onClick={handleApply} disabled={status != APPLICATION_STATUS_VALUES.CREATED}>
            <ListItemIcon>
              <AssignmentTurnedInOutlined color="primary" />
            </ListItemIcon>
            Apply
          </MenuItem>
        )}
        {userRole === RECRUITER_ROLE && (
          <MenuItem
            onClick={handleSelectInterview}
            disabled={status != APPLICATION_STATUS_VALUES.UNDER_REVIEW}
          >
            <ListItemIcon>
              <AssignmentTurnedInOutlined color="primary" />
            </ListItemIcon>
            Select for Interview
          </MenuItem>
        )}
        <MenuItem onClick={handleCancel}>
          <ListItemIcon>
            <Block color="primary" />
          </ListItemIcon>
          Cancel Match
        </MenuItem>
        <MenuItem component={Link} to={`/app/jobs/${jobId}`}>
          <ListItemIcon>
            <ExitToApp color="primary" />
          </ListItemIcon>
          Go to Job Posting
        </MenuItem>
        <MenuItem onClick={handleClose}>
          <ListItemIcon>
            <ChatBubbleOutline color="primary" />
          </ListItemIcon>
          Message
        </MenuItem>
      </Menu>
    </Card>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  flexCenter: {
    display: "flex",
    alignItems: "center"
  },
  matchCard: {
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
    padding: theme.spacing(LAYOUT_PADDING),
    alignItems: "center",
    marginTop: theme.spacing(LAYOUT_PADDING)
  }
}));

export default MatchCard;
