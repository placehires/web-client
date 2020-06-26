import React from "react";
import { useStaticQuery, graphql } from "gatsby";
import Container from "@material-ui/core/Container";
import { makeStyles, Theme, createStyles } from "@material-ui/core/styles";
import Header from "./Header";
import SEO from "./SEO";
import useGlobalContext from "../hooks/useGlobalContext";

console.log(typeof Image);

type LayoutProps = {
  children: React.ReactNode;
  signedIn?: boolean;
  backgroundImg?: string;
};

const useStyles = makeStyles((theme: Theme) =>
  createStyles({
    body: {
      paddingTop: theme.spacing(5)
    },
    bg: {
      backgroundImage: (props) => `url(${props.backgroundImg})`,
      backgroundColor: "#FFFFFF",
      backgroundRepeat: "no-repeat",
      backgroundAttachment: "fixed",
      backgroundSize: "cover",
      backgroundPosition: "center center"
    }
  })
);

const Layout: React.FC<LayoutProps> = (props) => {
  const { state } = useGlobalContext();
  const classes = useStyles(props);
  const children: React.ReactNode = props.children;
  const signedIn: boolean = props.signedIn;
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
      <div className={classes.bg}>
        <Container
          component="div"
          maxWidth="lg"
          className={`${classes.body} ${state?.bodyClassName}`}
        >
          <main>{children}</main>
          {/* <Footer /> */}
        </Container>
      </div>
    </>
  );
};

export default Layout;
