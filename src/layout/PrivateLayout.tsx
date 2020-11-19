import Container from "@material-ui/core/Container";
import { Theme, makeStyles } from "@material-ui/core/styles";
import classNames from "classnames";
import React from "react";

import EmailVerificationBar from "../components/EmailVerificationBar";
import { LAYOUT_PADDING } from "../constants/styles";
import PrivateHeader from "./PrivateHeader";
import SEO from "./SEO";

type PrivateLayoutProps = {
  children: React.ReactNode;
  disableGutters?: boolean;
  fullHeight?: boolean;
  disableGuttersMobile?: boolean;
  disableHorizontalGuttersMobile?: boolean;
  maxWidth?: "md" | "lg"; // default "lg"
};

const PrivateLayout: React.FC<PrivateLayoutProps> = ({
  children,
  disableGutters,
  disableGuttersMobile,
  disableHorizontalGuttersMobile,
  fullHeight,
  maxWidth = "md"
}) => {
  const classes = useStyles({ disableGuttersMobile, disableHorizontalGuttersMobile });

  return (
    <div className={fullHeight ? classes.outer : ""}>
      <SEO withoutSiteTitle />
      <EmailVerificationBar />
      <PrivateHeader />
      <Container
        component="div"
        maxWidth={maxWidth}
        disableGutters={disableGutters}
        className={classNames(classes.body)}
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
  body: (props) => ({
    flex: 1,
    paddingTop: theme.spacing(LAYOUT_PADDING),
    paddingBottom: theme.spacing(LAYOUT_PADDING),
    [theme.breakpoints.down("xs")]: {
      ...(props.disableGuttersMobile && {
        padding: 0
      }),
      ...(props.disableHorizontalGuttersMobile && {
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
