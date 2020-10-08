import React from "react";
import { FluidObject } from "gatsby-image";
import { Container } from "@material-ui/core";
import SEO from "./SEO";
import PublicHeader from "./PublicHeader";
import Footer from "./Footer";

type PublicLayoutProps = {
  children: React.ReactNode;
  headerImage?: FluidObject;
  headerContent?: React.ReactNode;
  headerColor?: string;
  headerPageTitle?: string;
};

const PublicLayout: React.FC<PublicLayoutProps> = ({
  children,
  headerImage,
  headerContent,
  headerPageTitle
}) => {
  return (
    <div>
      <SEO />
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
