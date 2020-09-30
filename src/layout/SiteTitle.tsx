import React from "react";
import { Link as GLink } from "gatsby";
import { makeStyles } from "@material-ui/styles";
import { Typography } from "@material-ui/core";
import { PRIVATE_HOME } from "../utils/constants";

type SiteTitleProps = {
  siteTitle?: string;
  signedIn?: boolean;
};

const SiteTitle: React.FC<SiteTitleProps> = ({ siteTitle = "Matchii", signedIn = false }) => {
  const classes = useStyles();

  return (
    <>
      <Typography
        variant="h6"
        className={classes.title}
        component={GLink}
        to={signedIn ? PRIVATE_HOME : "/"}
        color="inherit"
        noWrap
      >
        {siteTitle}
      </Typography>
    </>
  );
};

const useStyles = makeStyles(() => ({
  title: {
    fontSize: "1 rem",
    textDecoration: "none"
  }
}));
export default SiteTitle;
