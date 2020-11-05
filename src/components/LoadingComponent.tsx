import { Theme, makeStyles } from "@material-ui/core/styles";
import { useLocation } from "@reach/router";
import React from "react";
import ScaleLoader from "react-spinners/ScaleLoader";

import { useUser } from "../hooks/authHooks";
import { EMAIL_BAR_HEIGHT, LAYOUT_PADDING, TOOLBAR_HEIGHT } from "../styles/variables";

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
  const user = useUser();
  const { pathname } = useLocation();
  const showingEmailBar = user && !user.emailVerified && pathname.startsWith("/app");
  const fixedHeightOffset = showingEmailBar ? TOOLBAR_HEIGHT + EMAIL_BAR_HEIGHT : TOOLBAR_HEIGHT;
  const classes = useStyles({ fixed, fixedHeightOffset });

  return (
    <div className={classes.loaderWrapper}>
      <ScaleLoader css={css} color={color} />
    </div>
  );
};

const useStyles = makeStyles<Theme, Partial<LoadingComponentProps & { fixedHeightOffset: number }>>(
  (theme: Theme) => ({
    loaderWrapper: (props) => ({
      display: "flex",
      justifyContent: "center",
      width: "100%",
      ...(props.fixed && {
        position: "fixed",
        top: `calc(${props.fixedHeightOffset}px + ${theme.spacing(LAYOUT_PADDING)})`,
        left: 0,
        right: 0
      })
    })
  })
);

export default LoadingComponent;
