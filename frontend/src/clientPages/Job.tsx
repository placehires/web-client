import React from "react";
import { RouteComponentProps } from "@reach/router";
import { useQuery } from "@apollo/react-hooks";
import Typography from "@material-ui/core/Typography";
import { makeStyles, Theme } from "@material-ui/core/styles";
import NotFoundComponent from "../components/NotFoundComponent";
import { JOB_WITH_COMPANY } from "../apollo/operations/jobOperations";
import LoadingComponent from "../components/LoadingComponent";
import ThemeImage from "../components/ThemeImage";
import AvatarIntro from "../components/profile/AvatarIntro";
import BoxLayout from "../components/BoxLayout";
import { JobWithCompanyQuery } from "../generated/graphqlTypes";

type JobPostProps = RouteComponentProps<{
  jobId: string;
}>;

const CreateJob: React.FC<JobPostProps> = ({ jobId }) => {
  const { data, loading, error } = useQuery<JobWithCompanyQuery>(JOB_WITH_COMPANY, {
    variables: { id: jobId }
  });
  const classes = useStyles();

  if (loading) return <LoadingComponent />;
  if (error) return <h1>Oops, something went wrong</h1>;
  if (!data || !data.job) return <NotFoundComponent />;
  const { position, description, location, qualifications, company } = data.job;

  return (
    <>
      <BoxLayout withoutPadding>
        <ThemeImage imageLink={company.backgroundURL} />
        <AvatarIntro avatarURL={company.avatarURL} variant="rounded" />
        <div className={classes.title}>
          <Typography variant="h5">{`${position} | ${location}`}</Typography>
          <Typography variant="subtitle1">
            <strong>{company.name}</strong>
          </Typography>
        </div>
        <div className={classes.content}>
          <Typography variant="subtitle1" gutterBottom>
            <strong>Description</strong>
          </Typography>
          <Typography variant="body1">{description}</Typography>
          <Typography variant="subtitle1" className={classes.qualifications} gutterBottom>
            <strong>Qualifications</strong>
          </Typography>
          <ul className={classes.qualificationsList}>
            {qualifications.map((qualification, index) => (
              <li key={index}>
                <Typography variant="body1"> {qualification}</Typography>
              </li>
            ))}
          </ul>
        </div>
      </BoxLayout>
    </>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  title: {
    padding: theme.spacing(0, 3, 2),
    borderBottom: "1px solid #a6a6a6",
    textAlign: "center"
  },
  content: {
    padding: theme.spacing(3, 3)
  },
  qualifications: {
    marginTop: theme.spacing(2)
  },
  qualificationsList: {
    margin: 0
  }
}));

export default CreateJob;
