import React from "react";
import { useStaticQuery, graphql } from "gatsby";
import Container from "@material-ui/core/Container";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Header from "./Header";
import SEO from "./SEO";
import useGlobalContext from "../hooks/useGlobalContext";
import { LAYOUT_PADDING } from "../styles/variables";

type LayoutProps = {
  children: React.ReactNode;
  signedIn?: boolean;
  noBodyStyle?: boolean;
};

const Layout: React.FC<LayoutProps> = ({ children, signedIn, noBodyStyle }) => {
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
        disableGutters
        className={noBodyStyle ? "" : `${classes.body} ${state?.bodyClassName}`}
      >
        <main>{children}</main>
        {/* <Footer /> */}
      </Container>
    </>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  body: {
    padding: theme.spacing(LAYOUT_PADDING)
  }
}));

export default Layout;
