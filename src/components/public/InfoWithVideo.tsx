import React from "react";
import HalfHalfInfoSection from "./HalfHalfInfoSection";
import VideoWithBackground from "./VideoWithBackground";

type InfoWithVideoProps = {
  header: string;
  content: string;
  video: { src: string; title: string; thumbnail: string };
};

const InfoWithVideo: React.FC<InfoWithVideoProps> = ({ header, content, video }) => {
  return (
    <HalfHalfInfoSection header={header} content={content} spacing={4} minHeight={0}>
      <VideoWithBackground video={video} />
    </HalfHalfInfoSection>
  );
};

export default InfoWithVideo;
