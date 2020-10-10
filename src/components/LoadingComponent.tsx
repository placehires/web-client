import { styled } from "@material-ui/core/styles";
import React from "react";
import ScaleLoader from "react-spinners/ScaleLoader";

type LoadingComponentProps = {
  size?: number;
  css?: string;
  color?: string;
};

const LoadingComponent: React.FC<LoadingComponentProps> = ({ css = "", color = "#4a148c" }) => {
  return (
    <LoaderWrapper>
      <ScaleLoader css={css} color={color} />
    </LoaderWrapper>
  );
};

const LoaderWrapper = styled("div")({
  display: "flex",
  justifyContent: "center",
  width: "100%"
});

export default LoadingComponent;
