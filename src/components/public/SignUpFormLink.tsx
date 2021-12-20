import { Box, Button, Typography } from "@mui/material";
import { StaticImage } from "gatsby-plugin-image";
import React from "react";
import { signUpFormUrl } from "../../constants/general";

type SignUpFormLinkProps = {
  subtitle: string;
  title: string;
};

const SignUpFormLink: React.FC<SignUpFormLinkProps> = ({ subtitle, title }) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        my: "5rem",
        ".content": {
          position: "relative",
          zIndex: 1
        },
        ".topAbstract": {
          transform: "rotate(-170deg)",
          marginLeft: "-50%",
          marginBottom: "-5%",
          objectPosition: "contain !important"
        },
        ".bottomAbstract": {
          transform: "rotate(10deg)",
          marginRight: "-50%",
          marginTop: "-5%",
          objectPosition: "contain !important"
        }
      }}
    >
      <StaticImage className="topAbstract" width={120} src="../../assets/abstract-1.png" alt="" />
      <div className="content">
        <Typography variant="subtitle1" gutterBottom>
          {subtitle}
        </Typography>
        <Typography variant="h3" component="h2" color="primary.main" mb="1.875rem" fontWeight={800}>
          {title}
        </Typography>
        <Button
          href={signUpFormUrl}
          target="_blank"
          rel="noreferrer"
          size="large"
          variant="contained"
          color="primary"
        >
          Sign Up for Lounch
        </Button>
      </div>
      <StaticImage
        className="bottomAbstract"
        width={120}
        src="../../assets/abstract-1.png"
        alt=""
      />
    </Box>
  );
};

export default SignUpFormLink;
