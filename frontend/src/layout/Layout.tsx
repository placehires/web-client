import React from "react";
import { useStaticQuery, graphql } from "gatsby";
import Header from "./Header";
import SEO from "./SEO";
import Footer from "./Footer";
import Container from "@material-ui/core/Container";

type LayoutProps = {
  children: React.ReactNode;
  signedIn?: boolean;
};

const Layout: React.FC<LayoutProps> = ({ children, signedIn }) => {
  const data = useStaticQuery(graphql`
    query SiteTitleQuery {
      site {
        siteMetadata {
          title
        }
      }
    }
  `);

  return (
    <React.Fragment>
      <SEO />
      <Header signedIn={signedIn} siteTitle={data.site.siteMetadata.title} />
      <Container component="div" maxWidth="lg">
        <main>{children}</main>
        <Footer />
      </Container>
    </React.Fragment>
  );
};

export default Layout;
