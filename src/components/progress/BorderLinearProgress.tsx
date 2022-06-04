import { LinearProgress, LinearProgressProps } from "@mui/material";
import { withStyles } from "@placehires/react-component-library";
import React from "react";

export type AdditionalLinearProgressProps = {
  height?: number;
  /** Defaults to 70% of height */
  borderRadius?: number;
};

/** A linear progress with custom height and border radius */
const BorderLinearProgress: React.FC<AdditionalLinearProgressProps & LinearProgressProps> = ({
  ...linearProgressProps
}) => {
  return <LinearProgress {...linearProgressProps} />;
};

export default withStyles(BorderLinearProgress, (_, props) => ({
  root: {
    height: props.height || 10,
    borderRadius: props.borderRadius || props.height * 0.7 || 7
  },
  bar: {
    borderRadius: props.borderRadius || props.height * 0.7 || 7
  }
}));
