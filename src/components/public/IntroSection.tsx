import { Box, Container, SxProps, Typography } from "@mui/material";
import { GatsbyImage } from "gatsby-plugin-image";
import { IGatsbyImageData } from "gatsby-plugin-image/dist/src/components/gatsby-image.browser";
import React from "react";
import { OVERLAY_BACKGROUND } from "../../constants/styles";

export type IntroSectionProps = {
  image?: IGatsbyImageData;
  children?: React.ReactNode;
  title?: string;
  containerSx?: SxProps;
  imageSx?: SxProps;
  imageOverlay?: boolean;
};

const IntroSection: React.FC<IntroSectionProps> = ({
  children,
  image,
  title,
  containerSx,
  imageSx,
  imageOverlay
}) => {
  return (
    <Box
      sx={{
        position: "relative",
        background: imageOverlay ? OVERLAY_BACKGROUND : "transparent"
      }}
    >
      <Box
        sx={{
          position: "absolute",
          bgcolor: image ? "unset" : "secondary.main",
          width: "100%",
          height: "100%",
          top: 0,
          zIndex: -1,
          ".hero": {
            width: "100%",
            height: "100%"
          },
          ":after": {
            display: {
              sm: "none",
              xs: "block"
            },
            content: "''",
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)"
          },
          ...imageSx
        }}
      >
        {image && (
          <GatsbyImage className="hero" image={image} alt={title || "hero"} loading="eager" />
        )}
      </Box>
      <Container
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          height: children
            ? 600
            : {
                xl: 500,
                lg: 400,
                md: 350,
                xs: 300
              },
          color: {
            sm: "text.primary",
            xs: "primary.contrastText"
          },
          ...containerSx
        }}
      >
        {children || (
          <Typography
            variant="h1"
            align="center"
            color={image ? "primary.contrastText" : "secondary.contrastText"}
          >
            {title}
          </Typography>
        )}
      </Container>
    </Box>
  );
};

export default IntroSection;
