import React from "react";
import EmailVerificationBar from "../components/EmailVerificationBar";
import PrivateHeader from "./PrivateHeader";
import PublicHeader from "./PublicHeader";
import { graphql, useStaticQuery } from "gatsby";

type HeaderProps = {
  signedIn?: boolean;
};

const Header: React.FC<HeaderProps> = ({ signedIn }) => {
  const { site } = useStaticQuery(graphql`
    query SiteTitleQuery {
      site {
        siteMetadata {
          title
        }
      }
    }
  `);

  return signedIn ? (
    <>
      <EmailVerificationBar />
      <PrivateHeader />
    </>
  ) : (
    <PublicHeader siteTitle={site.siteMetadata.title} />
  );
};

export default Header;
