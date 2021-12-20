import { Pause, PlayCircleOutline } from "@mui/icons-material";
import { Container, Grid, IconButton, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { graphql } from "gatsby";
import { getImage } from "gatsby-plugin-image";
import React, { useRef, useState } from "react";
import videoThumbnail from "../assets/videoThumbnail.png";
import IntroSection from "../components/public/IntroSection";
import SignUpFormLink from "../components/public/SignUpFormLink";
import PublicLayout from "../layout/PublicLayout";

const ForApplicants: React.FC<any> = ({ data }) => {
  const {
    mdx: {
      frontmatter: {
        seoTitle,
        header,
        contentText,
        video1Title,
        video2Title,
        video1,
        video2,
        actionSubtitle,
        actionTitle
      }
    },
    headerImage: headerImageRes
  } = data;
  const [isPlaying, setIsPlaying] = useState(false);
  const headerImage = getImage(headerImageRes);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleVideoButtonClick = () => {
    if (videoRef.current) {
      setIsPlaying(!isPlaying);
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play();
    }
  };

  return (
    <PublicLayout seoTitle={seoTitle}>
      <IntroSection
        image={headerImage}
        title="For Applicants"
        containerSx={{ height: { sm: 585, xs: 350 } }}
      >
        <Typography variant="h1" align="center" color="primary.contrastText">
          Applicants
        </Typography>
      </IntroSection>
      <Container sx={{ mt: "5rem" }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography
              variant="h3"
              component="h2"
              color="primary.main"
              mb="1.875rem"
              fontWeight={800}
            >
              {header}
            </Typography>
            <Typography paragraph sx={{ whiteSpace: "pre-line" }}>
              {contentText}
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                position: "relative",
                video: {
                  borderRadius: "7px",
                  display: "block"
                },
                ":after": {
                  content: "''",
                  position: "absolute",
                  right: { sm: "-1rem", xs: "-0.5rem" },
                  bottom: { sm: "-1rem", xs: "-0.5rem" },
                  width: "100%",
                  height: "100%",
                  bgcolor: "primary.main",
                  borderRadius: "7px",
                  zIndex: -1
                }
              }}
            >
              <video
                ref={videoRef}
                controls
                width="100%"
                preload="metadata"
                poster={videoThumbnail}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              >
                <source src={video1} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              {!isPlaying && (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    position: "absolute",
                    left: 0,
                    top: 0,
                    width: "100%",
                    height: "100%",
                    bgcolor: "rgba(0,0,0,0.37)",
                    borderRadius: "7px"
                  }}
                >
                  <IconButton
                    size="small"
                    sx={{
                      background: "linear-gradient(87.65deg, #4A148C 4.39%, #78649F 92.68%)",
                      cursor: "pointer"
                    }}
                    onClick={handleVideoButtonClick}
                  >
                    {isPlaying ? (
                      <Pause fontSize="large" sx={{ color: "white" }} />
                    ) : (
                      <PlayCircleOutline fontSize="large" sx={{ color: "white" }} />
                    )}
                  </IconButton>
                </Box>
              )}
            </Box>
          </Grid>
        </Grid>
        <SignUpFormLink subtitle={actionSubtitle} title={actionTitle} />
      </Container>
    </PublicLayout>
  );
};

export const applicantsPageQuery = graphql`
  query ApplicantsPage($id: String!) {
    mdx(id: { eq: $id }) {
      frontmatter {
        seoTitle
        header
        contentText
        video1Title
        video2Title
        video1
        video2
        actionSubtitle
        actionTitle
      }
    }

    headerImage: file(relativePath: { eq: "forApplicants.png" }) {
      ...fluidImage
    }
  }
`;

export default ForApplicants;
