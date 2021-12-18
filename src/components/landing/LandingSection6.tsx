import { Avatar, Box, Container, Typography } from "@mui/material";
import { StaticImage } from "gatsby-plugin-image";
import React from "react";

interface LandingSection6Props {
  title: string;
  description: string;
}

const LandingSection6: React.FC<LandingSection6Props> = ({ title, description }) => {
  return (
    <Box sx={{ bgcolor: "primary.light", mb: { xs: "4rem", sm: "7rem" } }}>
      <Container>
        <Box
          sx={{
            position: "relative",
            display: "grid",
            alignItems: "center",
            gridTemplateColumns: {
              md: "200px 2fr 1fr",
              xs: "50px 2fr 1fr"
            },
            ".img": {
              mt: "1rem",
              mb: "-4rem"
            },
            ".innerImage": {
              objectFit: "contain !important" as any
            }
          }}
        >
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
              justifySelf: "flex-start"
            }}
          >
            02
          </Avatar>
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
          <StaticImage
            className="img"
            imgClassName="innerImage"
            src="../../assets/matching.png"
            alt=""
          />
        </Box>
      </Container>
    </Box>
  );
};

export default LandingSection6;
