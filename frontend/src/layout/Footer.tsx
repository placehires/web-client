import React from "react";
import styled from "styled-components";

const Footer: React.FC = () => {
  return (
    <FooterWrapper>
      Copyright &copy; {new Date().getFullYear()} RandomPeeps
    </FooterWrapper>
  );
};

const FooterWrapper = styled.footer`
  margin-top: 50px;
`;

export default Footer;
