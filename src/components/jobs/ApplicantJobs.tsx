import Box from "@material-ui/core/Box";
import Typography from "@material-ui/core/Typography";
import React from "react";
import { useActiveJobWithCompanyQuery } from "../../generated/graphqlHooks";
import BoxLayout from "../BoxLayout";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { LAYOUT_PADDING } from "../../constants/styles";
import ApplicantJobPreview from "./ApplicantJobPreview";
import { Company, Job, JobBaseFieldsFragment } from "../../generated/graphqlTypes";
import JobPreviewForm from "./JobPreviewForm";
import {ExtendedButton} from "@matchii-dev/react-component-library";

const ApplicantJobs = ({}) => {
  const {data, loading, error} = useActiveJobWithCompanyQuery();
  const classes = useStyles();
  const [selectedCompany, setSelectedCompany] = React.useState<null | Company>(null);
  const [selectedJobProps, setSelectedJobProps] = React.useState<null | Omit<JobBaseFieldsFragment, '_id' | 'companyId'| 'recruiterId'>>(null);

  const handleSelectedJob = (job: Job) => {
    setSelectedCompany(job.company);
    setSelectedJobProps(job);
  }
  if(!data) return null;

  return (
    <div>
      <Box textAlign="center" mb={2}>
        <Typography component="h1" variant="h2">
          Applicant can see theirs jobs here !
        </Typography>
        <Typography component="h2" variant="h3">
          Stay up to date with new postings !
        </Typography>
      </Box>
      <div className={classes.body}>
        <div>
          <BoxLayout className={classes.jobList}>
            {data && !data.activeJobs.length ? (
              <BoxLayout>
                <Typography variant="h6" align="center">
                  This is where your applications would appear
                </Typography>
              </BoxLayout>
            ) : (
              data.activeJobs.map((job) => (
                <BoxLayout >
                  <ApplicantJobPreview job={job} company={job.company} key={job._id} />
                  <ExtendedButton onClick={() => handleSelectedJob(job)} className={classes.button} variant={'contained'} color={'primary'}>
                    I'm interested
                  </ExtendedButton>
                </BoxLayout>
              ))
            )}
          </BoxLayout>
        </div>

        <div>
          {
            selectedCompany && selectedJobProps ? (
            <div className={classes.jobPreview}>
              <JobPreviewForm jobProps={selectedJobProps} company={selectedCompany}/>
            </div>) : null
          }
        </div>

      </div>
    </div>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  body: {
    display: "flex",
    justifyContent: "center",
    padding: theme.spacing(LAYOUT_PADDING)
  },
  jobList:{
    width: "150%",
    marginRight: theme.spacing(15),
    justifyContent: "center",

  },
  jobPreview: {
    display: "flex",
    width: "85%",
    marginLeft: theme.spacing(30)
  },
  button: {
    left: "75%"
  }
}));

export default ApplicantJobs;