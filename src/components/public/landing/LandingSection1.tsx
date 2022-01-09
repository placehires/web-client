import { ExtendedButton } from "@matchii-dev/react-component-library";
import { Box, Typography } from "@mui/material";
import React from "react";
import IntroSection from "../IntroSection";
import { IGatsbyImageData } from "gatsby-plugin-image";

interface LandingSection1Props {
  image: IGatsbyImageData;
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
      imageSx={{
        "picture img": {
          objectPosition: {
            xs: "67% 0px",
            md: "unset"
          }
        }
      }}
    >
      <Box
        sx={{
          maxWidth: 500,
          textAlign: {
            sm: "left",
            xs: "center"
          }
        }}
      >
        <Typography variant="h2" component="h1" mb={2}>
          {title}
        </Typography>
        <Typography
          sx={{
            mb: 3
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
