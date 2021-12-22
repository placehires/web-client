import { Box, Card, Grid, Typography, useTheme } from "@mui/material";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";

interface LandingSection4Props {
  benefits: Array<{
    icon: any;
    title: string;
    description: string;
  }>;
}

const BoxContent: React.FC<any> = ({ iconSrc, header, content }) => {
  const theme = useTheme();

  return (
    <Grid
      item
      xs={12}
      sm={6}
      md={4}
      sx={{
        display: "flex",
        [theme.breakpoints.down("sm")]: {
          img: {
            height: 35,
            width: 35
          }
        }
      }}
    >
      <img src={iconSrc} alt="icon" width={48} height={48} />
      <Card
        sx={{
          p: "1.5rem",
          bgcolor: "primary.light",
          ml: {
            xs: "0.5rem",
            sm: "2rem"
          }
        }}
        elevation={0}
      >
        <Typography variant="h4" color="primary.main" mb="1.5rem" fontWeight={600}>
          {header}
        </Typography>
        <Typography paragraph>{content}</Typography>
      </Card>
    </Grid>
  );
};

const LandingSection4: React.FC<LandingSection4Props> = ({ benefits }) => {
  const cardList = benefits.map((item) => (
    <BoxContent
      iconSrc={item.icon}
      header={item.title}
      content={item.description}
      key={item.title}
    />
  ));

  return (
    <Box mb="5rem">
      <Typography
        variant="h3"
        component="h2"
        color="primary.main"
        textAlign="center"
        mb="2rem"
        fontWeight={800}
      >
        Benefits of Matchii Experience
      </Typography>

      <Box
        sx={{
          display: {
            xs: "none",
            sm: "block"
          }
        }}
      >
        <Grid container spacing={3}>
          {cardList}
        </Grid>
      </Box>

      <Box
        sx={{
          display: {
            xs: "block",
            sm: "none"
          },
          ".customSlider": {
            ".slick-dots": {
              bottom: "-2rem",
              "li button:before": {
                fontSize: 10,
                color: "primary.main"
              }
            }
          }
        }}
      >
        <Slider className="customSlider" dots adaptiveHeight arrows={false}>
          {cardList}
        </Slider>
      </Box>
    </Box>
  );
};

export default LandingSection4;
