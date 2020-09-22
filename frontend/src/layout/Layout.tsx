import React from "react";
import Container from "@material-ui/core/Container";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Header from "./Header";
import SEO from "./SEO";
import useGlobalContext from "../hooks/useGlobalContext";
import { LAYOUT_PADDING } from "../styles/variables";
import classNames from "classnames";

type LayoutProps = {
  children: React.ReactNode;
  signedIn?: boolean;
  noBodyStyle?: boolean;
  fullHeight?: boolean;
};

const Layout: React.FC<LayoutProps> = ({ children, signedIn, noBodyStyle, fullHeight }) => {
  const { state } = useGlobalContext();
  const classes = useStyles();

  return (
    <div className={fullHeight ? classes.outer : ""}>
      <SEO />
      <Header signedIn={signedIn} />
      <Container
        component="div"
        maxWidth="lg"
        disableGutters
        className={classNames(classes.body, {
          [classes.bodyPadding]: !noBodyStyle,
          [state?.bodyClassName]: noBodyStyle
        })}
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
    flex: 1
  },
  bodyPadding: {
    padding: theme.spacing(LAYOUT_PADDING)
  },
  main: {
    height: "100%"
  }
}));

export default Layout;
