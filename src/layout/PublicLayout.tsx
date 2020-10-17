import { Container } from "@material-ui/core";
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
};

const PublicLayout: React.FC<PublicLayoutProps> = ({
  children,
  headerImage,
  headerContent,
  headerPageTitle,
  seoTitle = headerPageTitle
}) => {
  return (
    <div>
      <SEO title={seoTitle} />
      <PublicHeader fluidImage={headerImage} pageTitleOnBackground={headerPageTitle}>
        {headerContent}
      </PublicHeader>
      <Container component="div" maxWidth="lg">
        <main>{children}</main>
      </Container>
      <Footer />
    </div>
  );
};

export default PublicLayout;
