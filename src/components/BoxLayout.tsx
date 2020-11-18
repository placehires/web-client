import { Container, Paper } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import React from "react";

import { BOX_BACKGROUND_COLOR, BOX_SHADOW } from "../constants/styles";

export type BoxLayoutProps = {
  children: React.ReactNode;
  /**
   * True to remove padding
   */
  withoutPadding?: boolean;
  /**
   * Min height in theme spacing values
   */
  minHeight?: number;
  /**
   * ClassName to be applied to Paper element inside the box
   */
  className?: string;
};

/**
 * A box layout used throughout application to display
 */
const BoxLayout: React.FC<BoxLayoutProps> = ({
  children,
  withoutPadding,
  minHeight,
  className
}) => {
  const classes = useStyles({ withoutPadding, minHeight });
  return (
    <Container className={classes.container} maxWidth="md">
      <Paper className={`${classes.paper} ${className}`} elevation={5} square>
        {children}
      </Paper>
    </Container>
  );
};

type StyleProps = {
  withoutPadding?: boolean;
  minHeight: number;
};

const useStyles = makeStyles<Theme, StyleProps>((theme: Theme) => ({
  container: {
    position: "relative",
    marginBottom: theme.spacing(2),
    [theme.breakpoints.down("sm")]: {
      padding: 0
    }
  },
  paper: (props) => ({
    [theme.breakpoints.down("xs")]: {
      padding: props.withoutPadding ? 0 : theme.spacing(2)
    },
    padding: props.withoutPadding ? 0 : theme.spacing(3),
    minHeight: props.minHeight ? theme.spacing(props.minHeight) : 0,
    backgroundColor: BOX_BACKGROUND_COLOR,
    ...BOX_SHADOW,
    border: "1px solid #bfbfbf"
  })
}));

export default BoxLayout;
