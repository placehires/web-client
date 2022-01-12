import { makeStyles } from "@matchii-dev/react-component-library";
import { Avatar } from "@mui/material";
import Typography from "@mui/material/Typography";
import { navigate } from "gatsby";
import React from "react";
import { employmentTypeToReadable, getCompanyAvatarURL } from "../../constants/general";
import { PREVIEW_AVATAR_DIMENSIONS } from "../../constants/styles";
import { Job } from "../../generated/graphqlTypes";
import BoxLayout from "../BoxLayout";

type RecruiterJobPreviewProps = {
  job: Job;
};

const RecruiterJobPreview: React.FC<RecruiterJobPreviewProps> = ({
  job: { _id, position, location, company, employmentType }
}) => {
  const { classes } = useStyles();

  return (
    <BoxLayout>
      <div className={classes.wrapper} onClick={() => navigate(_id)}>
        <Avatar
          src={getCompanyAvatarURL(company.avatarURL)}
          className={classes.avatar}
          variant="rounded"
        />
        <div className={classes.mainInfo}>
          <Typography variant="h6">{position.name}</Typography>
          <Typography color="textSecondary">{location}</Typography>
          <Typography color="textSecondary">{employmentTypeToReadable(employmentType)}</Typography>
        </div>
      </div>
    </BoxLayout>
  );
};

const useStyles = makeStyles()((theme) => ({
  wrapper: {
    display: "flex",
    cursor: "pointer"
  },
  avatar: {
    ...PREVIEW_AVATAR_DIMENSIONS
  },
  mainInfo: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    marginLeft: theme.spacing(2)
  }
}));

export default RecruiterJobPreview;
