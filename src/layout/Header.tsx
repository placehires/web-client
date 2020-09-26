import React from "react";
import EmailVerificationBar from "../components/EmailVerificationBar";
import PrivateHeader from "./PrivateHeader";
import PublicHeader from "./PublicHeader";
import { graphql, useStaticQuery } from "gatsby";
import { makeStyles, Theme } from "@material-ui/core/styles";

type HeaderProps = {
  signedIn?: boolean;
  hideXl?: boolean;
};

const Header: React.FC<HeaderProps> = ({ signedIn, hideXl }) => {
  const classes = useStyles();
  const { site } = useStaticQuery(graphql`
    query SiteTitleQuery {
      site {
        siteMetadata {
          title
        }
      }
    }
  `);

  return (
    <div className={hideXl ? classes.hideXl : ""}>
      {signedIn ? (
        <>
          <EmailVerificationBar />
          <PrivateHeader />
        </>
      ) : (
        <PublicHeader siteTitle={site.siteMetadata.title} />
      )}
    </div>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  hideXl: {
    [theme.breakpoints.up(theme.breakpoints.values.lg + 1)]: {
      display: "none"
    }
  }
}));

export default Header;
