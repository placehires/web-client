import { makeStyles } from "@matchii-dev/react-component-library";
import Container from "@mui/material/Container";
import React from "react";
import EmailVerificationBar from "../components/EmailVerificationBar";
import PrivateHeader from "./PrivateHeader";
import SEO from "./SEO";

type PrivateLayoutProps = {
  children: React.ReactNode;
  disableGutters?: boolean;
  fullHeight?: boolean;
  disableGuttersMobile?: boolean;
  disableHorizontalGuttersMobile?: boolean;
  maxWidth?: "md" | "lg"; // default "md",
  className?: string; // Classname applied to "main"
};

const PrivateLayout: React.FC<PrivateLayoutProps> = ({
  children,
  disableGutters,
  disableGuttersMobile,
  disableHorizontalGuttersMobile,
  fullHeight,
  className = ""
}) => {
  const { classes } = useStyles({
    fullHeight,
    disableGutters,
    disableGuttersMobile,
    disableHorizontalGuttersMobile
  });

  return (
    <div className={fullHeight ? classes.outer : ""}>
      <SEO withoutSiteTitle />
      <EmailVerificationBar />
      <PrivateHeader />
      <Container component="main" className={`${classes.main} ${className}`} sx={{ mt: "1.5rem" }}>
        {children}
      </Container>
    </div>
  );
};

const useStyles = makeStyles<Partial<PrivateLayoutProps>>()((theme, props) => ({
  outer: {
    display: "flex",
    flexFlow: "column",
    flex: 1
  },
  main: {
    display: "flex",
    flexDirection: "column",
    ...(props.fullHeight && {
      flex: 1
    })
  }
}));

export default PrivateLayout;
