import Container from "@material-ui/core/Container";
import { Theme, makeStyles } from "@material-ui/core/styles";
import classNames from "classnames";
import React from "react";

import EmailVerificationBar from "../components/EmailVerificationBar";
import { LAYOUT_PADDING } from "../styles/variables";
import PrivateHeader from "./PrivateHeader";
import SEO from "./SEO";

type PrivateLayoutProps = {
  children: React.ReactNode;
  signedIn?: boolean;
  disableGutters?: boolean;
  fullHeight?: boolean;
  disableGuttersMobile?: boolean;
  gutterTopBottom?: boolean;
  maxWidth?: "md" | "lg" // default "lg"
};

const PrivateLayout: React.FC<PrivateLayoutProps> = ({
  children,
  signedIn,
  disableGutters,
  disableGuttersMobile,
  gutterTopBottom,
  fullHeight,
                                                       maxWidth= "lg"
}) => {
  const classes = useStyles({ disableGuttersMobile, gutterTopBottom });

  return (
    <div className={fullHeight ? classes.outer : ""}>
      <SEO />
      <EmailVerificationBar />
      <PrivateHeader />
      <Container
        component="div"
        maxWidth={maxWidth}
        disableGutters={disableGutters}
        className={classNames(classes.body, {})}
      >
        <main className={fullHeight ? classes.main : ""}>{children}</main>
      </Container>
    </div>
  );
};

const useStyles = makeStyles<Theme, Partial<PrivateLayoutProps>>((theme: Theme) => ({
  outer: {
    display: "flex",
    flexFlow: "column",
    position: "fixed",
    height: "100%",
    width: "100%"
  },
  body: props => ({
    flex: 1,
    ...(props.gutterTopBottom && {
      paddingTop: LAYOUT_PADDING,
      paddingBottom: LAYOUT_PADDING,
    }),
    [theme.breakpoints.down("sm")]: {
      ...(props.disableGuttersMobile && {
        paddingLeft: 0,
        paddingRight: 0
      })
    }
  }),
  main: {
    height: "100%"
  }
}));

export default PrivateLayout;
