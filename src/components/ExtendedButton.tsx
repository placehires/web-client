import Button, { ButtonProps } from "@material-ui/core/Button";
import CircularProgress from "@material-ui/core/CircularProgress";
import { Theme, makeStyles } from "@material-ui/core/styles";
import React from "react";

import { customButtonColor } from "../constants/styles";

export type ExtendedButtonProps = {
  hidden?: boolean;
  loaderSize?: number;
  loading?: boolean;
  /**
   * Custom background color for contained variant
   */
  backgroundColor?: string;
};

/**
 * An extended Material UI button.
 */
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

  return (
    !hidden && (
      <Button disabled={loading} className={buttonClass} {...buttonProps}>
        {loading && <CircularProgress size={loaderSize} className={classes.spinner} />}
        <div className={classes.contentWrapper}>{children}</div>
      </Button>
    )
  );
};

const useStyles = makeStyles<Theme, Partial<ExtendedButtonProps>>(() => ({
  button: (props) => ({
    ...(props.backgroundColor && customButtonColor(props.backgroundColor)),
    "& .MuiButton-label": {
      justifyContent: props.loading && "center"
    }
  }),
  contentWrapper: (props) => ({
    opacity: props.loading ? 0 : 1
  }),
  spinner: (props) => ({
    position: "absolute",
    ...(props.backgroundColor && {
      color: props.backgroundColor
    })
  })
}));

export default ExtendedButton;
