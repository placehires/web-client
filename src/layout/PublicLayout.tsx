import { Container } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import { FluidObject } from "gatsby-image";
import React from "react";

import Footer from "./Footer";
import PublicHeader from "./PublicHeader";
import SEO from "./SEO";

type PublicLayoutProps = {
  children: React.ReactNode;
  headerImage?: FluidObject;
  headerContent?: React.ReactNode;
  headerColor?: string;
  headerPageTitle?: string;
  seoTitle?: string;
  withoutSiteTitle?: boolean;
  noFooter?: boolean;
  // max height of entire page is full screen height
  fullHeight?: boolean;
};

const PublicLayout: React.FC<PublicLayoutProps> = ({
  children,
  headerImage,
  headerContent,
  headerPageTitle,
  seoTitle = headerPageTitle,
  withoutSiteTitle,
  noFooter,
  fullHeight
}) => {
  const classes = useStyles({ fullHeight });

  return (
    <div className={classes.wrapper}>
      <SEO title={seoTitle} withoutSiteTitle={withoutSiteTitle} />
      <PublicHeader fluidImage={headerImage} pageTitleOnBackground={headerPageTitle}>
        {headerContent}
      </PublicHeader>
      <Container component="div" maxWidth="lg" className={classes.body}>
        <main>{children}</main>
      </Container>
      {!noFooter && <Footer />}
    </div>
  );
};

const useStyles = makeStyles<Theme, Pick<PublicLayoutProps, "fullHeight">>((theme: Theme) => ({
  wrapper: (props) => ({
    ...(props.fullHeight && {
      display: "flex",
      position: "fixed",
      flexDirection: "column",
      top: 0,
      bottom: 0,
      left: 0,
      right: 0
    })
  }),
  body: (props) => ({
    ...(props.fullHeight && {
      flex: 1
    })
  })
}));

export default PublicLayout;
