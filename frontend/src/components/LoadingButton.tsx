import React from "react";
import CircularProgress from "@material-ui/core/CircularProgress";
import Button, { ButtonProps } from "@material-ui/core/Button";

interface LoadingButtonProps extends ButtonProps {
  hidden?: boolean;
  children: React.ReactNode;
  loaderSize?: number;
  loading: boolean;
}

const LoadingButton: React.FC<LoadingButtonProps> = ({
  hidden,
  children,
  loaderSize = 25,
  loading,
  ...props
}) => {
  return (
    <Button
      disabled={loading}
      {...props}
      style={hidden ? { display: "none" } : {}}
    >
      {loading && <CircularProgress size={loaderSize} />}
      {!loading && children}
    </Button>
  );
};

export default LoadingButton;
