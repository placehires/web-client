import { Grid, Typography } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import React from "react";

import { useVideoAnalytics } from "../../hooks/analyticsHooks";
import { noBackgroundWrapper } from "../../styles/variables";
import MiddleHeader from "./MiddleHeader";

type InfoWithVideoProps = {
  subHeader: string;
  header: string;
  headerBorderWidth?: number;
  content: React.ReactNode;
  videos: { src: string; label: string }[];
};

const InfoWithVideo: React.FC<InfoWithVideoProps> = ({
  subHeader,
  header,
  headerBorderWidth,
  content,
  videos
}) => {
  const classes = useStyles();
  const videoEventProps = useVideoAnalytics();

  return (
    <div className={classes.bodyWrapper}>
      <MiddleHeader subHeader={subHeader} header={header} headerBorderWidth={headerBorderWidth} />
      <Typography className={classes.content}>{content}</Typography>
      <Typography variant="h4" color="primary" gutterBottom>
        Videos
      </Typography>
      <Grid container spacing={4}>
        {videos.map(({ label, src }, index) => (
          <Grid item xs={12} sm={6} key={index}>
            <Typography variant="h5">{label}</Typography>
            <video controls width="100%" preload="metadata" title={label} {...videoEventProps}>
              <source src={`${src}#t=0.001`} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  bodyWrapper: {
    ...noBackgroundWrapper(),
    paddingBottom: 0
  },
  content: {
    margin: theme.spacing(5, 0, 3)
  }
}));

export default InfoWithVideo;
