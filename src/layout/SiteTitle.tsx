import { makeStyles } from "@material-ui/core/styles";
import { Link as GLink } from "gatsby";
import { StaticImage } from "gatsby-plugin-image";
import React from "react";
import { staticImageDefaultProps } from "../constants/gatsby";
import { PRIVATE_HOME } from "../constants/general";

type SiteTitleProps = {
  signedIn?: boolean;
  purple?: boolean;
};

const SiteTitle: React.FC<SiteTitleProps> = ({ signedIn = false, purple = false }) => {
  const classes = useStyles();
  if (signedIn) purple = false;

  return (
    <div className={classes.wrapper}>
      <GLink
        to={signedIn ? PRIVATE_HOME : "/"}
        className={classes.title}
        aria-label="Matchii Home Link"
      >
        <StaticImage
          src="../assets/logoCircle.png"
          loading="eager"
          alt=""
          width={50}
          height={50}
          {...staticImageDefaultProps}
        />
      </GLink>
    </div>
  );
};

const useStyles = makeStyles(() => ({
  wrapper: {
    display: "flex",
    alignItems: "center"
  },
  title: {
    textDecoration: "none"
  }
}));

export default SiteTitle;
