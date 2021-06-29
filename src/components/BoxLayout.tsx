import { Button, Container, Paper, Typography } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { ExpandLess, ExpandMore } from "@material-ui/icons";
import React, { useState } from "react";
import { BOX_BACKGROUND_COLOR } from "../constants/styles";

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
  expandableArea?: React.ReactNode;
};

/**
 * A box layout used throughout application to display
 */
const BoxLayout: React.FC<BoxLayoutProps> = ({
  children,
  withoutPadding,
  minHeight,
  className,
  expandableArea
}) => {
  const classes = useStyles({ withoutPadding, minHeight });
  const [expanded, setExpanded] = useState(false);
  const ExpandIcon = expanded ? ExpandLess : ExpandMore;

  return (
    <Container className={classes.container} maxWidth="md">
      <Paper className={`${classes.paper} ${className}`} variant="outlined">
        {children}
        {expanded && expandableArea}
        {expandableArea && (
          <div className={classes.moreWrapper}>
            <Button
              className={classes.moreButton}
              onClick={() => setExpanded(!expanded)}
              endIcon={<ExpandIcon fontSize="large" color="inherit" />}
            >
              <Typography color="inherit">{expanded ? "Show less" : "Show more"}</Typography>
            </Button>
          </div>
        )}
      </Paper>
    </Container>
  );
};

type StyleProps = {
  withoutPadding?: boolean;
  minHeight: number;
};

const borderRadius = 10;
const padding = 3;
const paddingXs = 2;

const useStyles = makeStyles<Theme, StyleProps>((theme: Theme) => ({
  container: {
    position: "relative",
    marginBottom: theme.spacing(2),
    [theme.breakpoints.down("sm")]: {
      padding: 0
    }
  },
  paper: (props) => ({
    minHeight: props.minHeight ? theme.spacing(props.minHeight) : 0,
    backgroundColor: BOX_BACKGROUND_COLOR,
    borderRadius: borderRadius,
    padding: props.withoutPadding ? 0 : theme.spacing(padding),
    [theme.breakpoints.down("xs")]: {
      padding: props.withoutPadding ? 0 : theme.spacing(paddingXs)
    }
  }),
  moreWrapper: (props) => ({
    borderTop: "1px solid rgba(0, 0, 0, 0.12)",
    margin: props.withoutPadding ? 0 : theme.spacing(padding, -padding, -padding),
    [theme.breakpoints.down("xs")]: {
      margin: props.withoutPadding ? 0 : theme.spacing(paddingXs, -paddingXs, -paddingXs)
    }
  }),
  moreButton: {
    width: "100%",
    textTransform: "none",
    padding: 8,
    borderRadius: `0 0 ${borderRadius}px ${borderRadius}px`,
    "& .MuiButton-endIcon": {
      marginLeft: 4,
      marginRight: -2
    }
  }
}));

export default BoxLayout;
