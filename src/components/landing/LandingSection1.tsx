import { ExtendedButton } from "@matchii-dev/react-component-library";
import { Box, Typography } from "@mui/material";
import React from "react";
import IntroSection from "../public/IntroSection";

interface LandingSection1Props {
  image: any;
  title: string;
  description: string;
  signUpFormUrl: string;
}

const LandingSection1: React.FC<LandingSection1Props> = ({
  image,
  title,
  description,
  signUpFormUrl
}) => {
  return (
    <IntroSection
      image={image}
      title={title}
      imageOverlay={false}
      imageSx={{
        "picture img": {
          objectPosition: {
            xs: "67% 0px"
          }
        }
      }}
    >
      <Box
        sx={{
          maxWidth: "600px",
          textAlign: {
            sm: "left",
            xs: "center"
          }
        }}
      >
        <Typography variant="h1" component="h1" fontWeight={800} mb="1rem">
          {title}
        </Typography>
        <Typography
          sx={{
            mb: {
              sm: "1.5rem",
              xs: "8rem"
            }
          }}
        >
          {description}
        </Typography>
        <ExtendedButton
          href={signUpFormUrl}
          target="_blank"
          rel="noreferrer"
          variant="contained"
          color="primary"
          size="large"
        >
          Sign Up for launch
        </ExtendedButton>
      </Box>
    </IntroSection>
  );
};

export default LandingSection1;
