import { Grid, Typography } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import React from "react";
import videoThumbnail from "../../assets/videoThumbnail.png";
import { noBackgroundWrapper } from "../../constants/styles";
import { VideoEventProps } from "../../hooks/analyticsHooks";
import InfoHeader from "./InfoHeader";

type InfoWithVideoProps = {
  header: string;
  headerBorderWidth?: number;
  content: string | React.ReactNode;
  videos: { src: string; label: string; eventProps: VideoEventProps }[];
};

const InfoWithVideo: React.FC<InfoWithVideoProps> = ({
  header,
  headerBorderWidth,
  content,
  videos
}) => {
  const classes = useStyles();

  return (
    <div className={classes.bodyWrapper}>
      <InfoHeader header={header} headerBorderWidth={headerBorderWidth} center />
      <Typography className={classes.content}>{content}</Typography>
      {videos.length > 1 && (
        <Typography variant="h4" color="primary" gutterBottom>
          Videos
        </Typography>
      )}
      <Grid container spacing={4} justifyContent="center">
        {videos.map(({ label, src, eventProps }, index) => (
          <Grid item xs={12} sm={6} key={index}>
            <Typography variant="h5" {...(videos.length == 1 && { align: "center" })}>
              {label}
            </Typography>
            <video controls width="100%" preload="metadata" {...eventProps} poster={videoThumbnail}>
              <source src={src} type="video/mp4" />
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
    ...noBackgroundWrapper(0),
    paddingBottom: 0
  },
  content: {
    whiteSpace: "pre-line",
    margin: theme.spacing(4, 0, 3)
  }
}));

export default InfoWithVideo;
