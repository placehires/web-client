import { makeStyles } from "@matchii-dev/react-component-library";
import { Container } from "@mui/material";
import { IGatsbyImageData } from "gatsby-plugin-image";
import React from "react";
import { LAYOUT_PADDING } from "../constants/styles";
import Footer from "./Footer";
import PublicHeader from "./PublicHeader";
import SEO from "./SEO";

type StyleProps = {
  // make max height of entire page the full screen height
  fullHeight?: boolean;
  // add top and bottom padding for body
  bodyPadding?: boolean;
  // limit width for text content oriented pages (such as blog, privacy...)
  contentHeavy?: boolean;
};

type PublicLayoutProps = StyleProps & {
  children: React.ReactNode;
  headerImage?: IGatsbyImageData;
  headerContent?: React.ReactNode;
  headerColor?: string;
  headerPageTitle?: string;
  stickyHeader?: boolean;
  seoTitle?: string;
  withoutSiteTitle?: boolean;
  noFooter?: boolean;
};

const PublicLayout: React.FC<PublicLayoutProps> = ({
  children,
  headerImage,
  headerContent,
  headerPageTitle,
  stickyHeader,
  seoTitle = headerPageTitle,
  withoutSiteTitle,
  noFooter,
  headerColor,
  ...styleProps
}) => {
  const { classes } = useStyles(styleProps);

  return (
    <div className={classes.wrapper}>
      <SEO title={seoTitle} withoutSiteTitle={withoutSiteTitle} />
      <PublicHeader
        image={headerImage}
        pageTitleOnBackground={headerPageTitle}
        color={headerColor}
        sticky={stickyHeader}
      >
        {headerContent}
      </PublicHeader>
      <Container component="div" maxWidth="lg" className={classes.body}>
        <main className={classes.bodyMain}>{children}</main>
      </Container>
      {!noFooter && <Footer />}
    </div>
  );
};

const useStyles = makeStyles<StyleProps>()((theme, props) => ({
  wrapper: {
    minHeight: "100%",
    ...(props.fullHeight && {
      position: "fixed",
      top: 0,
      bottom: 0,
      left: 0,
      right: 0
    })
  },
  body: {
    flex: 1,
    ...((props.bodyPadding || props.contentHeavy) && {
      paddingTop: theme.spacing(LAYOUT_PADDING),
      paddingBottom: theme.spacing(LAYOUT_PADDING),
      [theme.breakpoints.up("md")]: {
        paddingTop: theme.spacing(LAYOUT_PADDING + 1),
        paddingBottom: theme.spacing(LAYOUT_PADDING + 1)
      }
    })
  },
  bodyMain: {
    ...(props.contentHeavy && {
      maxWidth: 900,
      margin: "auto"
    })
  }
}));

export default PublicLayout;
