import { CircularProgress, Typography } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import useMediaQuery from "@material-ui/core/useMediaQuery";
import React from "react";

const DEFAULT_BACKGROUND_COLOR = "#8c8c8c";

type CircularProgressWithLabelProps = {
  value: number;
  thickness?: number;
  size?: number;
  xsSize?: number;
  color?: "secondary" | "inherit"; // defaults to primary,
  backgroundColor?: "default" | string; // defaults to gray
};

// a circular progress with label and background color
const CircularProgressWithLabel: React.FC<CircularProgressWithLabelProps> = ({
  value,
  size = 150,
  xsSize,
  thickness = 8,
  color,
  backgroundColor
}) => {
  if (backgroundColor === "default") backgroundColor = DEFAULT_BACKGROUND_COLOR;
  const classes = useStyles({ backgroundColor });
  const xsScreen = useMediaQuery((theme: Theme) => theme.breakpoints.only("xs"));
  if (xsScreen && xsSize) size = xsSize;

  return (
    <div className={classes.wrapper}>
      <CircularProgress
        variant="static"
        value={value}
        thickness={thickness}
        size={size}
        color={color}
        className={classes.progress}
      />
      <div className={classes.label}>
        <Typography variant="h6" component="div">{`${Math.round(value)}%`}</Typography>
      </div>
      <CircularProgress
        variant="static"
        thickness={thickness}
        size={size}
        value={100}
        className={classes.backgroundCircle}
      />
    </div>
  );
};

const useStyles = makeStyles<Theme, Partial<CircularProgressWithLabelProps>>((theme) => ({
  wrapper: {
    display: "inline-flex",
    position: "relative"
  },
  progress: {
    zIndex: 1
  },
  label: {
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    position: "absolute",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  backgroundCircle: (props) => ({
    position: "absolute",
    color: props.backgroundColor,
    ...(!props.backgroundColor && { display: "none" })
  })
}));

export default CircularProgressWithLabel;
