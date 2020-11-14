import Button, { ButtonProps } from "@material-ui/core/Button";
import CircularProgress from "@material-ui/core/CircularProgress";
import { Theme, makeStyles } from "@material-ui/core/styles";
import React from "react";

import { customButtonColor } from "../constants/styles";

type ExtendedButtonProps = {
  hidden?: boolean;
  loaderSize?: number;
  loading?: boolean;
  backgroundColor?: string; // for contained variant
};

const ExtendedButton = <C extends React.ElementType>({
  hidden,
  children,
  loaderSize = 25,
  loading,
  className,
  backgroundColor,
  ...props
}: ButtonProps<C, { component?: C }> & ExtendedButtonProps) => {
  const classes = useStyles({ loading, backgroundColor });
  const buttonProps = !loading ? props : { ...props, startIcon: null, endIcon: null };
  const buttonClass = className ? `${className} ${classes.button} ` : classes.button;

  return (!hidden &&
    <Button disabled={loading} className={buttonClass} {...buttonProps}>
      {loading && <CircularProgress size={loaderSize} />}
      {!loading && children}
    </Button>
  );
};

const useStyles = makeStyles<Theme, Partial<ExtendedButtonProps>>(() => ({
  button: (props) => ({
    ...(props.hidden && { display: "none !important"}),
    ...(props.backgroundColor && customButtonColor(props.backgroundColor)),
    '& .MuiButton-label': {
      justifyContent: props.loading && "center"
    }
  })
}));

export default ExtendedButton;
