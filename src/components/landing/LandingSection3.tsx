import { Avatar, Box } from "@mui/material";
import { StaticImage } from "gatsby-plugin-image";
import React from "react";
import HalfHalfInfoSection from "../public/HalfHalfInfoSection";

interface LandingSection3Props {
  experienceContent: string;
}

const LandingSection3: React.FC<LandingSection3Props> = ({ experienceContent }) => {
  return (
    <HalfHalfInfoSection header="The Matchii Experience" content={experienceContent}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          mx: "auto",
          ".topAbstract": {
            transform: "rotate(-170deg)",
            marginLeft: "-200px",
            marginBottom: -4,
            objectPosition: "contain !important"
          },
          ".bottomAbstract": {
            transform: "rotate(10deg)",
            marginRight: "-200px",
            marginTop: -4,
            objectPosition: "contain !important"
          }
        }}
      >
        <StaticImage className="topAbstract" width={120} src="../../assets/abstract-1.png" alt="" />
        <Box
          sx={{
            display: "grid",
            gap: 3,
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
      </Box>
    </HalfHalfInfoSection>
  );
};

export default LandingSection3;
