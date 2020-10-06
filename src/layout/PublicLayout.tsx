import React from "react";
import Container from "@material-ui/core/Container";
import SEO from "./SEO";
import PublicHeader from "./PublicHeader";
import { IFluidObject } from "gatsby-background-image";
import Footer from "./Footer";

type PublicLayoutProps = {
  children: React.ReactNode;
  headerImage?: IFluidObject;
  headerContent?: React.ReactNode;
  headerColor?: string;
};

const PublicLayout: React.FC<PublicLayoutProps> = ({ children, headerImage, headerContent }) => {
  return (
    <div>
      <SEO />
      <PublicHeader fluidImage={headerImage} backgroundHeight={500} color="#fff">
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
