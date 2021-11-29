import { makeStyles } from "@matchii-dev/react-component-library";
import { Link as GLink } from "gatsby";
import { StaticImage } from "gatsby-plugin-image";
import React from "react";
import { PRIVATE_HOME } from "../constants/general";

type SiteTitleProps = {
  signedIn?: boolean;
};

const SiteTitle: React.FC<SiteTitleProps> = ({ signedIn = false }) => {
  const { classes } = useStyles();

  return (
    <div className={classes.wrapper}>
      <GLink
        to={signedIn ? PRIVATE_HOME : "/"}
        className={classes.title}
        aria-label="Matchii Home Link"
      >
        <StaticImage src="../assets/logoCircle.png" loading="eager" alt="" width={50} height={50} />
      </GLink>
    </div>
  );
};

const useStyles = makeStyles()(() => ({
  wrapper: {
    display: "flex",
    alignItems: "center"
  },
  title: {
    textDecoration: "none"
  }
}));

export default SiteTitle;
