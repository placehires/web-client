import { LinearProgress, LinearProgressProps } from "@material-ui/core";
import { withStyles } from "@material-ui/core/styles";
import React from "react";

export type AdditionalLinearProgressProps = {
  height?: number;
  /**
   * Defaults to 70% of height
   */
  borderRadius?: number;
};

/**
 * A linear progress with custom height and border radius
 */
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
    borderRadius: props.borderRadius || props.height * 0.7 || 7
  }),
  bar: (props) => ({
    borderRadius: props.borderRadius || props.height * 0.7 || 7
  })
}))(BorderLinearProgress);
