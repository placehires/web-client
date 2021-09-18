import Typography from "@material-ui/core/Typography";
import React from "react";
import { Company, JobBaseFieldsFragment } from "../../generated/graphqlTypes";
import BoxLayout from "../BoxLayout";
import { usePositionBasicQuery } from "../../generated/graphqlHooks";
import NotFoundComponent from "../NotFoundComponent";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { LAYOUT_PADDING } from "../../constants/styles";
import { Avatar } from "@material-ui/core";
import { LocationOn } from "@material-ui/icons";
import ISO6391 from "iso-639-1";
import { employmentTypeToReadable, getCompanyAvatarURL, languageLevelTypeToReadable } from "../../constants/general";


type JobPreviewFormProps = {
  jobProps: Omit<JobBaseFieldsFragment, '_id' | 'companyId'| 'recruiterId' | 'filterDeadline' | 'maxFilteredApplicants'>;
  company?: Company;
};



const JobPreviewForm: React.FC<JobPreviewFormProps> = ({ jobProps , company}) => {

  const classes = useStyles();
  const {
    data: positionData,
    loading: positionLoading
  } = usePositionBasicQuery({ variables: { id: jobProps.positionId}});

  if(!positionData) return <NotFoundComponent />;

  return (
    <BoxLayout>
      <BoxLayout className={classes.main}>

        <div className={classes.container}>

          <div className={classes.avatarContainer}>
            <Avatar src={getCompanyAvatarURL(company.avatarURL)} className={classes.avatar} />
            <div>
              <Typography gutterBottom>
                <strong>{positionData.position.name}</strong>
              </Typography>

              <Typography className={classes.details} variant="body2">
                <LocationOn color="primary" className={classes.icon} fontSize="small" /> {jobProps.location}
              </Typography>
            </div>
          </div>

          <div>
            <Typography gutterBottom>
              <strong>Position Type:</strong> {positionData.position.name}
            </Typography>
            <Typography gutterBottom>
              <strong>Job Location:</strong> {jobProps.location}
            </Typography>
            <Typography gutterBottom>
              <strong>Company:</strong> {company.name}
            </Typography>
          </div>


          <div>
            {jobProps.language ? (
              <div>
                <Typography gutterBottom>
                  <strong>Language:</strong> {ISO6391.getName(jobProps.language)}
                </Typography>
                <Typography gutterBottom>
                  <strong>Required Proficiency:</strong> {languageLevelTypeToReadable(jobProps.languageLevel)}
                </Typography>
              </div>
            ) : null }
          </div>

        </div>
        <div className={classes.content}>
          <Typography variant="subtitle1" gutterBottom>
            <strong>Description</strong>
          </Typography>
          <Typography variant="body1">{jobProps.description}</Typography>
          <Typography variant="subtitle1" className={classes.subtitle} gutterBottom>
            <strong>Employment Type</strong>
          </Typography>
          <Typography variant="body1">{employmentTypeToReadable(jobProps.employmentType)}</Typography>
          <Typography variant="subtitle1" className={classes.subtitle} gutterBottom>
            <strong>Years of experience</strong>
          </Typography>
          <Typography variant="body1">From {jobProps.yearsOfExperience[0]} to {jobProps.yearsOfExperience[1]} years</Typography>
          <Typography variant="subtitle1" className={classes.subtitle} gutterBottom>
            <strong>Salary (per hour)</strong>
          </Typography>
          <Typography variant="body1">From ${jobProps.salary[0]} to ${jobProps.salary[1]} an hour</Typography>
        </div>
      </BoxLayout>
    </BoxLayout>

  );
};

const useStyles = makeStyles((theme: Theme) => ({
  main: {
    marginTop: theme.spacing(2)
  },
  content: {
    padding: theme.spacing(3, 3)
  },
  subtitle: {
    marginTop: theme.spacing(2)
  },
  container: {
    display: "flex",
    justifyContent: "space-between",
    padding: theme.spacing(LAYOUT_PADDING)
  },
  avatarContainer: {
    display: "flex",
    flexDirection: "row"
  },
  avatar: {
    width: theme.spacing(8),
    height: theme.spacing(8),
    marginRight: theme.spacing(1)
  },
  details: {
    display: "flex",
    alignItems: "center"
  },
  icon: {
    marginLeft: theme.spacing(-0.5)
  }
}));

export default JobPreviewForm;
