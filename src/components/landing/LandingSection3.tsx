import { Avatar, Box, Grid, Typography } from "@mui/material";
import { StaticImage } from "gatsby-plugin-image";
import React from "react";

interface LandingSection3Props {
  experienceContent: string;
}

const LandingSection3: React.FC<LandingSection3Props> = ({ experienceContent }) => {
  return (
    <Grid container spacing={3} alignItems="center" mt="3rem" mb="5rem">
      <Grid item xs={12} sm={6}>
        <Typography variant="h3" component="h2" color="primary.main" mb="1.875rem" fontWeight={800}>
          The Matchii Experience
        </Typography>
        <Typography paragraph>{experienceContent}</Typography>
      </Grid>
      <Grid
        item
        xs={12}
        sm={6}
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          ".topAbstract": {
            transform: "rotate(-170deg)",
            marginLeft: "-200px",
            marginBottom: "-2rem",
            objectPosition: "contain !important"
          },
          ".bottomAbstract": {
            transform: "rotate(10deg)",
            marginRight: "-200px",
            marginTop: "-2rem",
            objectPosition: "contain !important"
          }
        }}
      >
        <StaticImage className="topAbstract" width={120} src="../../assets/abstract-1.png" alt="" />
        <Box
          sx={{
            display: "grid",
            gap: "1.5rem",
            gridTemplateColumns: "64px 64px"
          }}
        >
          {[1, 2, 3].map((item) => (
            <Avatar sx={{ height: 64, width: 64 }} key={item} />
          ))}
          <Avatar
            sx={{
              height: 64,
              width: 64,
              fontSize: "14px",
              bgcolor: "secondary.main",
              cursor: "pointer"
            }}
          >
            More
          </Avatar>
        </Box>
        <StaticImage
          className="bottomAbstract"
          width={120}
          src="../../assets/abstract-1.png"
          alt=""
        />
      </Grid>
    </Grid>
  );
};

export default LandingSection3;
