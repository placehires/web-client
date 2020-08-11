import React from "react";
import { RouteComponentProps } from "@reach/router";
import { styled } from "@material-ui/core/styles";

const NotFoundComponent: React.FC<RouteComponentProps> = () => (
  <Wrapper>
    <h1>(´・ω・`)</h1>
    <h4>We cannot find the page you are looking for...</h4>
  </Wrapper>
);

const Wrapper = styled("div")({
  textAlign: "center",
  padding: 50,
  "& h1": {
    fontSize: 40
  },
  "& h4": {
    paddingTop: 20
  }
});

export default NotFoundComponent;
