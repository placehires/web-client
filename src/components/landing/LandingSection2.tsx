import { Box, Card, Typography } from "@mui/material";
import { GatsbyImage } from "gatsby-plugin-image";
import React from "react";

interface LandingSection2Props {
  hubImage: any;
  bridgeImage: any;
}

const LandingSection2: React.FC<LandingSection2Props> = ({ hubImage, bridgeImage }) => {
  return (
    <Card
      sx={{
        position: "relative",
        p: "1.5rem 1.5rem 2rem",
        bgcolor: "primary.light",
        zIndex: 1,
        mt: {
          xs: "-3rem",
          sm: "-2.5rem"
        },
        boxShadow: {
          xs: "0px 2px 15px rgba(0, 0, 0, 0.16)",
          sm: "none"
        }
      }}
    >
      <Typography
        variant="h4"
        component="h4"
        color="primary.main"
        textAlign="center"
        mb="2rem"
        fontWeight={800}
      >
        Organizations that trust us
      </Typography>
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        sx={{
          maxWidth: "400px",
          mx: "auto",
          ".img": {
            width: "120px",
            ":not(:last-child)": {
              mr: "2rem"
            }
          }
        }}
      >
        <GatsbyImage className="img" image={hubImage} alt="Bridge" loading="eager" />
        <GatsbyImage className="img" image={bridgeImage} alt="Hub" loading="eager" />
      </Box>
    </Card>
  );
};

export default LandingSection2;
