import React from "react";
import { useMutation } from "@apollo/react-hooks";
import { Avatar, Card, ListItemIcon, Menu, MenuItem, Typography } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import {
  AssignmentTurnedInOutlined,
  Block,
  ChatBubbleOutline,
  ExpandMore,
  Help
} from "@material-ui/icons";
import {
  Application,
  UpdateApplicationStatusMutation,
  UpdateApplicationStatusMutationVariables
} from "../../generated/graphqlTypes";
import {
  RECRUITER_APPLICATIONS,

  UPDATE_APPLICATION_STATUS
} from "../../apollo/operations/applicationOperations";
import { alertSuccess } from "../../services/notificationService";
import { updateCacheAfterRemove } from "../../utils/utils";
import LoadingButton from "../LoadingButton";
import { APPLICATION_STATUS_VALUES } from "../../utils/constants";
import { LAYOUT_PADDING } from "../../styles/variables";

type ApplicationPreviewProps = {
  application: Application;
  callback?: Function;
};

const ApplicationPreview: React.FC<ApplicationPreviewProps> = ({
                                                     application: {
                                                       id,
                                                       status,
                                                       applicant
                                                     },
                                                     callback
                                                   }) => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [updateApplicationStatus, { loading }] = useMutation<
      UpdateApplicationStatusMutation,
      UpdateApplicationStatusMutationVariables
      >(UPDATE_APPLICATION_STATUS);
  const avatarSRC = applicant.avatarURL;
  const name = applicant.firstName.concat(` ${applicant.lastName}`);
  const classes = useStyles();

  const handleCancel = async () => {
      await updateApplicationStatus({
        variables: {
          id,
          status: APPLICATION_STATUS_VALUES.NO_LONGER_CONSIDERED
        },
        update: (cache) => {
          updateCacheAfterRemove(cache, RECRUITER_APPLICATIONS, id, {
            status: APPLICATION_STATUS_VALUES.UNDER_REVIEW
          });
        }
      });
      alertSuccess("Applicant no longer considered.");
  };

  const handleSelectInterview = async () => {
    await updateApplicationStatus({
      variables: {
        id,
        status: APPLICATION_STATUS_VALUES.SELECTED_FOR_INTERVIEW
      },
      update: (cache) => {
        updateCacheAfterRemove(cache, RECRUITER_APPLICATIONS, id, {
          status: APPLICATION_STATUS_VALUES.UNDER_REVIEW
        });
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
          <MenuItem
              onClick={handleSelectInterview}
              disabled={status != APPLICATION_STATUS_VALUES.UNDER_REVIEW}
          >
            <ListItemIcon>
              <AssignmentTurnedInOutlined color="primary" />
            </ListItemIcon>
            Select for Interview
          </MenuItem>
          <MenuItem onClick={handleCancel}>
            <ListItemIcon>
              <Block color="primary" />
            </ListItemIcon>
            Cancel Match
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

export default ApplicationPreview;