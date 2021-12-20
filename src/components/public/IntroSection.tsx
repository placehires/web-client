import { Box, Container, SxProps } from "@mui/material";
import { GatsbyImage } from "gatsby-plugin-image";
import React from "react";

export type IntroSectionProps = {
  children: React.ReactNode;
  image: any;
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
  imageOverlay = true
}) => {
  return (
    <Box
      sx={{
        position: "relative",
        background: imageOverlay ? "rgba(0,0,0,0.37)" : "transparent"
      }}
    >
      <Box
        sx={{
          position: "absolute",
          width: "100%",
          height: "100%",
          top: 0,
          zIndex: -1,
          ".img": {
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
        <GatsbyImage className="img" image={image} alt={title || "hero"} loading="eager" />
      </Box>
      <Container
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          height: 761,
          color: {
            sm: "text.primary",
            xs: "primary.contrastText"
          },
          ...containerSx
        }}
      >
        {children}
      </Container>
    </Box>
  );
};

export default IntroSection;
