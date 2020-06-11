import React from "react";
import { useStaticQuery, graphql } from "gatsby";
import Container from "@material-ui/core/Container";
import { Theme } from "@material-ui/core";
import { makeStyles } from "@material-ui/styles";
import Header from "./Header";
import SEO from "./SEO";
import useGlobalContext from "../hooks/useGlobalContext";

type LayoutProps = {
  children: React.ReactNode;
  signedIn?: boolean;
};

const Layout: React.FC<LayoutProps> = ({ children, signedIn }) => {
  const { state } = useGlobalContext();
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
    <>
      <SEO />
      <Header signedIn={signedIn} siteTitle={data.site.siteMetadata.title} />
      <Container
        component="div"
        maxWidth="lg"
        className={`${classes.body} ${state?.bodyClassName}`}
      >
        <main>{children}</main>
        {/* <Footer /> */}
      </Container>
    </>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  body: {
    paddingTop: theme.spacing(5)
  }
}));

export default Layout;
