import { Avatar, Box, IconButton } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import React from "react";
import {
  employmentTypeToReadable,
  getCompanyAvatarURL
} from "../../constants/general";
import { Company, Job } from "../../generated/graphqlTypes";
import { Link } from "gatsby";
import { usePositionBasicQuery } from "../../generated/graphqlHooks";


type ApplicantJobPreviewProps = {
  job: Job,
  company: Company;
  handleSelectedJob?: (job: Job) => void;
};

const ApplicantJobPreview: React.FC<ApplicantJobPreviewProps> = ({job,company,handleSelectedJob}) => {
  const classes = useStyles();
  const {
    data: positionData,
    loading: positionLoading
  } = usePositionBasicQuery({ variables: { id: job.positionId}});

  if(!positionData) return null;

  return (
      <Box display="flex">
        <Avatar
          src={getCompanyAvatarURL(company.avatarURL)}
          className={classes.avatar}
          variant="square"
          component={Link}
          to={`/app/companies/${company._id}`}
        />
        <div className={classes.mainInfo}>
          <Typography
            variant="h6"
            className={classes.position}
          >
            {positionData.position?.name}
          </Typography>
          <Typography variant="subtitle1">{company.name}</Typography>
          <Typography variant="subtitle1">{employmentTypeToReadable(job.employmentType)}</Typography>
          <Typography variant="subtitle2" className={classes.location}>
            {job.location}
          </Typography>
        </div>
      </Box>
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
}));

export default ApplicantJobPreview;