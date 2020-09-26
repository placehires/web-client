import React from "react";
import Typography from "@material-ui/core/Typography";
import Box from "@material-ui/core/Box";
import { Link } from "gatsby";
import Button from "@material-ui/core/Button";
import BoxLayout from "../BoxLayout";
import { Job } from "../../generated/graphqlTypes";

type JobPreviewProps = {
  job: Job;
};

const JobPreview: React.FC<JobPreviewProps> = ({ job: { id, position, location } }) => {
  return (
    <BoxLayout>
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography>
          Position: <strong>{position}</strong>
        </Typography>
        <Typography>Location: {location}</Typography>
        <Button color="primary" size="small" component={Link} to={`/app/jobs/${id}`}>
          View Job
        </Button>
        <Button color="primary" size="small" component={Link} to={`/app/jobs/${id}/applications`}>
          View Applications
        </Button>
      </Box>
    </BoxLayout>
  );
};

export default JobPreview;
