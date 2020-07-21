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
  fullHeight?: boolean;
};

const Layout: React.FC<LayoutProps> = ({ children, signedIn, noBodyStyle, fullHeight }) => {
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
    <div className={fullHeight ? classes.outer : ""}>
      <SEO />
      <Header signedIn={signedIn} siteTitle={data.site.siteMetadata.title} />
      <Container
        component="div"
        maxWidth="lg"
        disableGutters
        className={noBodyStyle ? "" : `${classes.body} ${state?.bodyClassName}`}
      >
        <main className={fullHeight ? classes.main : ""}>{children}</main>
      </Container>
    </div>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  outer: {
    display: "flex",
    flexFlow: "column",
    position: "fixed",
    height: "100%",
    width: "100%"
  },
  body: {
    padding: theme.spacing(LAYOUT_PADDING),
    flexGrow: 1
  },
  main: {
    height: "100%"
  }
}));

export default Layout;
