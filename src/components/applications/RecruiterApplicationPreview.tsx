import { ExtendedButton } from "@matchii-dev/react-component-library";
import { Avatar, Card, Hidden, ListItemIcon, Menu, MenuItem, Typography } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import {
  AssignmentTurnedInOutlined,
  Block,
  ChatBubbleOutline,
  ExpandMore,
  Help
} from "@material-ui/icons";
import React, { useState } from "react";
import { LAYOUT_PADDING } from "../../constants/styles";
import {
  useHireApplicantMutation,
  useSelectForInterviewMutation,
  useUpdateApplicationStatusMutation
} from "../../generated/graphqlHooks";
import { Application, ApplicationStatus } from "../../generated/graphqlTypes";
import { alertSuccess } from "../../utils/popupUtils";

type ApplicationPreviewProps = {
  application: Pick<Application, "_id" | "status" | "applicant">;
};

const ApplicationPreview: React.FC<ApplicationPreviewProps> = ({
  application: { _id, status: appStatus, applicant }
}) => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [updateApplicationStatus, { loading: updateLoading }] =
    useUpdateApplicationStatusMutation();
  const [selectForInterview, { loading: selectLoading }] = useSelectForInterviewMutation();
  const [hireApplicant, { loading: hireLoading }] = useHireApplicantMutation();
  const [status, setStatus] = useState<ApplicationStatus>(appStatus);
  const avatarSRC = applicant.avatarURL;
  const name = applicant.firstName.concat(` ${applicant.lastName}`);
  const classes = useStyles();

  const loading = updateLoading || selectLoading || hireLoading;

  const handleCancel = async () => {
    await updateApplicationStatus({
      variables: {
        id: _id,
        status: ApplicationStatus.NO_LONGER_UNDER_CONSIDERATION
      }
    });
    alertSuccess("Applicant no longer considered.");
    setStatus(ApplicationStatus.NO_LONGER_UNDER_CONSIDERATION);
  };

  const handleSelectInterview = async () => {
    await selectForInterview({
      variables: {
        id: _id
      }
    });
    alertSuccess("Applicant selected for interview!");
    setStatus(ApplicationStatus.SELECTED_FOR_INTERVIEW);
  };

  const handleHire = async () => {
    await hireApplicant({
      variables: {
        id: _id
      }
    });
    alertSuccess("Applicant status changed to hired!");
    setStatus(ApplicationStatus.HIRED);
  };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Card className={classes.main}>
      <div className={classes.studentInfo}>
        <Help />
        <Avatar src={avatarSRC} />
        <div className={classes.studentName}>
          <Typography variant="h6">{name}</Typography>
          <Typography variant="subtitle2">Student</Typography>
        </div>
      </div>
      <Hidden mdDown>
        <div>
          <Typography variant="h6">Internship</Typography>
          <Typography variant="subtitle2">Experience Type</Typography>
        </div>
      </Hidden>
      <div>
        <Typography variant="h6">Status</Typography>
        <Typography variant="subtitle2">{status}</Typography>
      </div>
      <ExtendedButton loading={loading} variant="contained" color="primary" onClick={handleClick}>
        Action <ExpandMore />
      </ExtendedButton>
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
        {status == ApplicationStatus.UNDER_REVIEW && (
          <MenuItem onClick={handleSelectInterview}>
            <ListItemIcon>
              <AssignmentTurnedInOutlined color="primary" />
            </ListItemIcon>
            Select for Interview
          </MenuItem>
        )}
        {status == ApplicationStatus.SELECTED_FOR_INTERVIEW && (
          <MenuItem onClick={handleHire}>
            <ListItemIcon>
              <AssignmentTurnedInOutlined color="primary" />
            </ListItemIcon>
            Hire
          </MenuItem>
        )}

        {status != ApplicationStatus.NO_LONGER_UNDER_CONSIDERATION && (
          <MenuItem onClick={handleCancel}>
            <ListItemIcon>
              <Block color="primary" />
            </ListItemIcon>
            Cancel Match
          </MenuItem>
        )}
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
  main: {
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
    padding: theme.spacing(LAYOUT_PADDING),
    alignItems: "center",
    marginTop: theme.spacing(LAYOUT_PADDING)
  },
  studentInfo: {
    display: "flex",
    alignItems: "center"
  },
  studentName: {
    marginLeft: theme.spacing(3)
  }
}));

export default ApplicationPreview;
