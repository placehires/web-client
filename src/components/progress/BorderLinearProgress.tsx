import { LinearProgress, LinearProgressProps } from "@material-ui/core";
import { withStyles } from "@material-ui/core/styles";
import React from "react";

type AdditionalLinearProgressProps = {
  height?: number;
  borderRadius?: number;
};

// a linear progress with custom height and border radius
const BorderLinearProgress: React.FC<AdditionalLinearProgressProps & LinearProgressProps> = ({
  height,
  borderRadius,
  ...linearProgressProps
}) => {
  return <LinearProgress {...linearProgressProps} />;
};

export default withStyles<any, any, AdditionalLinearProgressProps>(() => ({
  root: (props) => ({
    height: props.height || 10,
    borderRadius: props.borderRadius || 7
  }),
  bar: (props) => ({
    borderRadius: props.borderRadius || 7
  })
}))(BorderLinearProgress);
