import { IconButton, Typography } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { AddCircle, SvgIconComponent } from "@material-ui/icons";
import React from "react";
import { LAYOUT_PADDING } from "../constants/styles";

type PageTitleProps = {
  title: string;
  subtitle?: string;
  action?: {
    icon: "add" | SvgIconComponent;
    onClick: () => void;
  };
  marginTop?: boolean;
};

const PageTitle: React.FC<PageTitleProps> = ({ title, subtitle, action, marginTop }) => {
  const classes = useStyles({ marginTop });

  return (
    <div className={classes.wrapper}>
      <Typography variant="h3" display="inline">
        {title}
      </Typography>
      {action && (
        <IconButton className={classes.action} onClick={action.onClick}>
          {typeof action.icon === "string" ? (
            <AddCircle color="primary" />
          ) : (
            <action.icon color="primary" />
          )}
        </IconButton>
      )}
      {subtitle && <Typography variant="subtitle1">{subtitle}</Typography>}
    </div>
  );
};

const useStyles = makeStyles<Theme, Pick<PageTitleProps, "marginTop">>((theme: Theme) => ({
  wrapper: (props) => ({
    marginTop: props.marginTop ? theme.spacing(LAYOUT_PADDING) : 0,
    marginBottom: theme.spacing(2),
    position: "relative"
  }),
  action: {
    position: "absolute",
    top: -5,
    marginLeft: theme.spacing(0.5)
  }
}));

export default PageTitle;
