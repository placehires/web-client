import React from "react";
import { useStaticQuery, graphql } from "gatsby";
import Header from "./Header";
import SEO from "./SEO";
import Footer from "./Footer";
import Container from "@material-ui/core/Container";
import { Theme } from "@material-ui/core";
import { makeStyles } from "@material-ui/styles";

type LayoutProps = {
  children: React.ReactNode;
  signedIn?: boolean;
};

const Layout: React.FC<LayoutProps> = ({ children, signedIn }) => {
  const classes = useStyles();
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
      <Container component="div" maxWidth="lg" className={classes.body}>
        <main>{children}</main>
        {/*<Footer />*/}
      </Container>
    </React.Fragment>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  body: {
    [theme.breakpoints.down("sm")]: {
      padding: 0
    }
  }
}));

export default Layout;
