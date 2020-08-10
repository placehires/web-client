import React from "react";
import CircularProgress from "@material-ui/core/CircularProgress";
import Button, { ButtonProps } from "@material-ui/core/Button";
import { makeStyles, Theme } from "@material-ui/core/styles";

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
  className,
  ...props
}) => {
  const classes = useStyles({ hidden, loading });
  const buttonProps = !loading ? props : { ...props, startIcon: null, endIcon: null };
  const buttonClass = className ? `${className} ${classes.button} ` : classes.button;

  return (
    <Button disabled={loading} className={buttonClass} {...buttonProps}>
      {loading && <CircularProgress size={loaderSize} />}
      {!loading && children}
    </Button>
  );
};

const useStyles = makeStyles<Theme, Partial<LoadingButtonProps>>(() => ({
  button: (props) => ({
    display: props.hidden ? "none !important" : "block",
    justifyContent: props.loading ? "center !important" : ""
  })
}));

export default LoadingButton;
