import React, { useState } from "react";
import Typography from "@material-ui/core/Typography";
import { useMutation } from "@apollo/react-hooks";
import { Avatar, Box, TextField } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { Link } from "gatsby";
import BoxLayout from "../BoxLayout";
import { UPDATE_APPLICATION_STATUS } from "../../apollo/operations/applicationOperations";
import { RECRUITER_APPLICATION_STATUS_OPTIONS } from "../../utils/constants";
import LoadingButton from "../LoadingButton";
import { alertSuccess } from "../../services/notificationService";
import {
  Application,
  UpdateApplicationStatusMutation,
  UpdateApplicationStatusMutationVariables
} from "../../generated/graphqlTypes";

type ApplicationPreviewProps = {
  application: Application;
};

const ApplicationPreview: React.FC<ApplicationPreviewProps> = ({
  application: {
    id,
    status,
    applicant: { id: applicantId, avatarURL, firstName, lastName }
  }
}) => {
  const classes = useStyles();
  const [formStatus, setFormStatus] = useState(status);
  const [updateApplicationStatus, { loading }] = useMutation<
    UpdateApplicationStatusMutation,
    UpdateApplicationStatusMutationVariables
  >(UPDATE_APPLICATION_STATUS);

  const handleSave = () => {
    updateApplicationStatus({
      variables: {
        id,
        status: formStatus
      }
    }).then(() => alertSuccess("Application status changed!"));
  };

  return (
    <BoxLayout>
      <Box display="flex" alignItems="center">
        <Avatar
          src={avatarURL}
          className={classes.avatar}
          variant="square"
          component={Link}
          to={`/app/${applicantId}`}
        />
        <div className={classes.mainInfo}>
          <Typography
            variant="h6"
            className={classes.name}
            component={Link}
            to={`/app/${applicantId}`}
          >
            {`${firstName} ${lastName}`}
          </Typography>
        </div>
        <TextField
          value={formStatus}
          select
          required
          onChange={(e) => setFormStatus(e.target.value)}
          name="status"
          SelectProps={{
            native: true
          }}
        >
          {RECRUITER_APPLICATION_STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </TextField>
        <div className={classes.action}>
          <LoadingButton variant="contained" color="primary" loading={loading} onClick={handleSave}>
            Save
          </LoadingButton>
        </div>
      </Box>
    </BoxLayout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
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
  name: {
    fontWeight: 600,
    color: "inherit",
    textDecoration: "none"
  },
  action: {
    marginLeft: theme.spacing(5)
  }
}));

export default ApplicationPreview;
