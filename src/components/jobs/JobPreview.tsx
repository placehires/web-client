import Box from "@material-ui/core/Box";
import Button from "@material-ui/core/Button";
import Typography from "@material-ui/core/Typography";
import { Link } from "gatsby";
import React from "react";
import { Job } from "../../generated/graphqlTypes";
import BoxLayout from "../BoxLayout";

type JobPreviewProps = {
  job: Job;
};

const JobPreview: React.FC<JobPreviewProps> = ({ job: { _id, positionId, location } }) => {
  return (
    <BoxLayout>
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography>
          Position: <strong>{positionId}</strong>
        </Typography>
        <Typography>Location: {location}</Typography>
        <Button color="primary" size="small" component={Link} to={`/app/jobs/${_id}`}>
          View Job
        </Button>
        <Button color="primary" size="small" component={Link} to={`/app/jobs/${_id}/applications`}>
          View Applications
        </Button>
      </Box>
    </BoxLayout>
  );
};

export default JobPreview;
