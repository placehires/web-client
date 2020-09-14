import React, {useState} from "react";
import { useMutation } from "@apollo/react-hooks";
import {Avatar, Card, Hidden, ListItemIcon, Menu, MenuItem, Typography} from "@material-ui/core";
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
  HireApplicantMutation,
  HireApplicantMutationVariables,
  SelectForInterviewMutation,
  SelectForInterviewMutationVariables,
  UpdateApplicationStatusMutation,
  UpdateApplicationStatusMutationVariables
} from "../../generated/graphqlTypes";
import {
  HIRE_APPLICANT,
  SELECT_FOR_INTERVIEW,

  UPDATE_APPLICATION_STATUS
} from "../../apollo/operations/applicationOperations";
import { alertSuccess } from "../../services/notificationService";
import LoadingButton from "../LoadingButton";
import { APPLICATION_STATUS_VALUES } from "../../utils/constants";
import { LAYOUT_PADDING } from "../../styles/variables";

type ApplicationPreviewProps = {
  application: Application;
};

const ApplicationPreview: React.FC<ApplicationPreviewProps> = ({
                                                     application: {
                                                       id,
                                                       status: appStatus,
                                                       applicant
                                                     }
                                                   }) => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [updateApplicationStatus, { loading: updateLoading }] = useMutation<
      UpdateApplicationStatusMutation,
      UpdateApplicationStatusMutationVariables
      >(UPDATE_APPLICATION_STATUS);
  const [selectForInterview, { loading: selectLoading }] = useMutation<SelectForInterviewMutation, SelectForInterviewMutationVariables>(SELECT_FOR_INTERVIEW);
  const [hireApplicant, {loading: hireLoading}] = useMutation<HireApplicantMutation, HireApplicantMutationVariables>(HIRE_APPLICANT);
  const [status, setStatus] = useState<string>(appStatus);
  const avatarSRC = applicant.avatarURL;
  const name = applicant.firstName.concat(` ${applicant.lastName}`);
  const classes = useStyles();

  const loading = updateLoading || selectLoading || hireLoading;

  const handleCancel = async () => {
      await updateApplicationStatus({
        variables: {
          id,
          status: APPLICATION_STATUS_VALUES.NO_LONGER_CONSIDERED
        }
      });
      alertSuccess("Applicant no longer considered.");
      setStatus(APPLICATION_STATUS_VALUES.NO_LONGER_CONSIDERED)
  };

  const handleSelectInterview = async () => {
    await selectForInterview({
      variables: {
        id
      }
    });
    alertSuccess("Applicant selected for interview!");
    setStatus(APPLICATION_STATUS_VALUES.SELECTED_FOR_INTERVIEW)
  };

  const handleHire = async () => {
    await hireApplicant({
      variables: {
        id
      }
    });
    alertSuccess("Applicant status changed to hired!");
    setStatus(APPLICATION_STATUS_VALUES.HIRED)
  }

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
          {status == APPLICATION_STATUS_VALUES.UNDER_REVIEW && <MenuItem
              onClick={handleSelectInterview}
          >
            <ListItemIcon>
              <AssignmentTurnedInOutlined color="primary" />
            </ListItemIcon>
            Select for Interview
          </MenuItem>}
          {status == APPLICATION_STATUS_VALUES.SELECTED_FOR_INTERVIEW && <MenuItem
              onClick={handleHire}
          >
            <ListItemIcon>
              <AssignmentTurnedInOutlined color="primary" />
            </ListItemIcon>
            Hire
          </MenuItem>}

          {status != APPLICATION_STATUS_VALUES.NO_LONGER_CONSIDERED && <MenuItem onClick={handleCancel}>
            <ListItemIcon>
              <Block color="primary" />
            </ListItemIcon>
            Cancel Match
          </MenuItem>}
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