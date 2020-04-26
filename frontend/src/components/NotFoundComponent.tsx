import React from "react";
import styled from "styled-components";
import { RouteComponentProps } from "@reach/router";

const NotFoundComponent: React.FC<RouteComponentProps> = () => (
  <Wrapper>
    <h1>(´・ω・`)</h1>
    <h4>We cannot find the page you are looking for...</h4>
  </Wrapper>
);

const Wrapper = styled.div`
  text-align: center;
  padding: 50px;
  h1 {
    font-size: 40px;
  }
  h4 {
    padding-top: 20px;
  }
`;

export default NotFoundComponent;
