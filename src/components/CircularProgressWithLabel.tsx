import React from "react";
import { CircularProgress, Box, Typography } from "@material-ui/core";

type CircularProgressWithLabelProps = {
  value: number;
  thickness?: number;
  size?: number;
  color?: "secondary" | "inherit"; // defaults to primary
};

const CircularProgressWithLabel: React.FC<CircularProgressWithLabelProps> = ({
  value,
  size = 150,
  thickness = 8,
  color
}) => {
  return (
    <Box position="relative" display="inline-flex">
      <CircularProgress
        variant="static"
        value={value}
        thickness={thickness}
        size={size}
        color={color}
      />
      <Box
        top={0}
        left={0}
        bottom={0}
        right={0}
        position="absolute"
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <Typography variant="h6" component="div">{`${Math.round(value)}%`}</Typography>
      </Box>
    </Box>
  );
};

export default CircularProgressWithLabel;
