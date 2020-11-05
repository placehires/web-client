import { Theme, makeStyles } from "@material-ui/core/styles";
import React from "react";
import ScaleLoader from "react-spinners/ScaleLoader";

import { LAYOUT_PADDING, TOOLBAR_HEIGHT } from "../styles/variables";

type LoadingComponentProps = {
  size?: number;
  css?: string;
  color?: string;
  fixed?: boolean;
};

const LoadingComponent: React.FC<LoadingComponentProps> = ({
  css = "",
  color = "#4a148c",
  fixed
}) => {
  const classes = useStyles({ fixed });

  return (
    <div className={classes.loaderWrapper}>
      <ScaleLoader css={css} color={color} />
    </div>
  );
};

const useStyles = makeStyles<Theme, Partial<LoadingComponentProps>>((theme: Theme) => ({
  loaderWrapper: (props) => ({
    display: "flex",
    justifyContent: "center",
    width: "100%",
    ...(props.fixed && {
      position: "fixed",
      top: `calc(${TOOLBAR_HEIGHT}px + ${theme.spacing(LAYOUT_PADDING)})`,
      left: 0,
      right: 0
    })
  })
}));

export default LoadingComponent;
