import { Box, Card, Grid, Typography, useTheme } from "@mui/material";
import React from "react";
import InfoHeader from "../InfoHeader";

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
      <Card
        sx={{
          p: 3,
          bgcolor: "secondary.main"
        }}
        elevation={0}
      >
        <img src={iconSrc} alt="icon" width={48} height={48} />
        <Typography component="h3" variant="h4" color="primary" mb={3}>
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
      <InfoHeader header="Benefits of Matchii Experience" center />
      <Grid container spacing={4}>
        {cardList}
      </Grid>
    </Box>
  );
};

export default LandingSection4;
