import { Button, Container, Tab, Tabs, Typography } from "@mui/material";
import { Link } from "gatsby";
import React, { useState } from "react";
import IntroSection from "../public/IntroSection";

interface LandingSection8Props {
  data: Array<{
    image: any;
    subtitle: string;
    title: string;
    buttonText: string;
    to: string;
  }>;
}

const LandingSection8: React.FC<LandingSection8Props> = ({ data }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const currentTab = data[selectedIndex];

  const handleTabChange = (_e: any, value: number) => {
    setSelectedIndex(value);
  };

  return (
    <Container sx={{ mb: "5rem" }}>
      <Tabs
        value={selectedIndex}
        TabIndicatorProps={{ style: { height: 3 } }}
        indicatorColor="primary"
        sx={{ mb: "1.5rem" }}
        onChange={handleTabChange}
      >
        <Tab label="For Restaurants" value={0} sx={{ fontWeight: 800 }} />
        <Tab label="For Applicants" value={1} sx={{ fontWeight: 800 }} />
      </Tabs>

      <IntroSection
        image={currentTab.image}
        title={currentTab.title}
        imageSx={{
          borderRadius: "5px",
          overflow: "hidden"
        }}
        containerSx={{ height: 511, color: "primary.contrastText" }}
      >
        <Typography align="center" color="inherit">
          {currentTab.subtitle}
        </Typography>
        <Typography variant="h2" component="h2" align="center" py="1rem" mb="1.5rem">
          {currentTab.title}
        </Typography>
        <Button
          {...{
            component: Link,
            to: currentTab.to
          }}
          variant="contained"
          color="primary"
          size="large"
          sx={{ mx: "auto", fontSize: { xs: 16, sm: 20 }, fontWeight: 800, px: "2rem" }}
        >
          {currentTab.buttonText}
        </Button>
      </IntroSection>
    </Container>
  );
};

export default LandingSection8;
