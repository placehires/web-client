import { Avatar, Box, Container, Typography } from "@mui/material";
import { StaticImage } from "gatsby-plugin-image";
import React from "react";

interface LandingSection5Props {
  title: string;
  description: string;
}

const LandingSection5: React.FC<LandingSection5Props> = ({ title, description }) => {
  return (
    <Container sx={{ mb: { xs: "4rem", sm: "7rem" } }}>
      <Typography
        variant="h3"
        component="h2"
        color="primary.main"
        textAlign="center"
        mb="2rem"
        fontWeight={800}
      >
        How it works
      </Typography>
      <Box
        sx={{
          position: "relative",
          display: "grid",
          alignItems: "center",
          gridTemplateColumns: {
            md: "1fr 2fr 200px",
            xs: "1fr 2fr 50px"
          },
          ".img": {
            mt: "1rem",
            mb: "-4rem"
          },
          ".innerImage": {
            objectFit: "contain !important" as any
          },
          ":after": {
            position: "absolute",
            content: "''",
            display: "block",
            top: 0,
            bottom: 0,
            left: "calc(-1 * (100vw - 100%))",
            right: {
              md: 200,
              xs: 50
            },
            borderRadius: "0 7px 7px 0",
            bgcolor: "primary.light",
            zIndex: -1
          }
        }}
      >
        <StaticImage
          className="img"
          imgClassName="innerImage"
          src="../../assets/questionnaire.png"
          alt=""
        />
        <Box
          sx={{
            padding: {
              xs: "0.5rem 0.5rem 0.5rem 1rem",
              sm: "1rem"
            },
            maxWidth: 310
          }}
        >
          <Typography
            variant="h4"
            sx={{
              color: "primary.main",
              fontWeight: 800,
              fontSize: {
                xs: "1rem",
                sm: "1.5rem"
              },
              mb: {
                xs: "0.5rem",
                sm: "1rem",
                md: "1.5rem"
              }
            }}
          >
            {title}
          </Typography>
          <Typography
            paragraph
            mb={0}
            sx={{
              fontSize: { xs: 11, sm: "1rem" }
            }}
          >
            {description}
          </Typography>
        </Box>
        <Avatar
          sx={{
            color: "text.primary",
            border: "1px solid",
            borderColor: "text.primary",
            bgcolor: "transparent",
            height: {
              xs: 36,
              sm: 48,
              md: 84
            },
            width: {
              xs: 36,
              sm: 48,
              md: 84
            },
            fontSize: {
              xs: 14,
              sm: 20,
              md: 32
            },
            justifySelf: "flex-end"
          }}
        >
          01
        </Avatar>
      </Box>
    </Container>
  );
};

export default LandingSection5;
