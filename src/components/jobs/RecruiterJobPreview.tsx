import { Avatar } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import { navigate } from "gatsby";
import React from "react";
import { employmentTypeToReadable, getCompanyAvatarURL } from "../../constants/general";
import { COMPANY_AVATAR_DIMENSIONS } from "../../constants/styles";
import { Job } from "../../generated/graphqlTypes";
import BoxLayout from "../BoxLayout";

type RecruiterJobPreviewProps = {
  job: Job;
};

const RecruiterJobPreview: React.FC<RecruiterJobPreviewProps> = ({
  job: { _id, position, location, company, employmentType }
}) => {
  const classes = useStyles();

  return (
    <BoxLayout>
      <div className={classes.wrapper} onClick={() => navigate(_id)}>
        <Avatar
          src={getCompanyAvatarURL(company.avatarURL)}
          className={classes.avatar}
          variant="square"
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

const useStyles = makeStyles((theme: Theme) => ({
  wrapper: {
    display: "flex",
    cursor: "pointer",
    "& :hover": {
      "& $position": {
        textDecoration: "underline"
      }
    }
  },
  avatar: {
    ...COMPANY_AVATAR_DIMENSIONS
  },
  mainInfo: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    marginLeft: theme.spacing(2)
  },
  position: {},
  divider: {
    margin: theme.spacing(3, 0)
  }
}));

export default RecruiterJobPreview;
