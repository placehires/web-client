import { AddCircle, SvgIconComponent } from "@mui/icons-material";
import { IconButton, Tooltip, Typography } from "@mui/material";
import { makeStyles } from "@placehires/react-component-library";
import React from "react";

type PageTitleProps = {
  title: string;
  subtitle?: string;
  action?: {
    icon: "add" | SvgIconComponent;
    onClick?: () => void;
    link?: string;
    disabled?: boolean;
    disabledTooltipText?: string;
  };
  marginTop?: boolean;
};

const PageTitle: React.FC<PageTitleProps> = ({ title, subtitle, action, marginTop }) => {
  const { classes } = useStyles({ marginTop });

  return (
    <div className={classes.wrapper}>
      <div className={classes.titleRow}>
        <Typography variant="h3" display="inline" color="primary" mb={1}>
          {title}
        </Typography>
        {action && (
          <Tooltip title={action.disabled ? action.disabledTooltipText : ""}>
            <span className={classes.action}>
              <IconButton
                onClick={action.onClick}
                disabled={action.disabled}
                size="large"
                href={action.link}
              >
                {typeof action.icon === "string" ? (
                  <AddCircle color="primary" />
                ) : (
                  <action.icon color="primary" />
                )}
              </IconButton>
            </span>
          </Tooltip>
        )}
      </div>
      {subtitle && (
        <Typography paragraph mb={0} variant="h5" color="textSecondary">
          {subtitle}
        </Typography>
      )}
    </div>
  );
};

const useStyles = makeStyles<Pick<PageTitleProps, "marginTop">>()((theme) => ({
  wrapper: {
    marginBottom: theme.spacing(3),
    position: "relative"
  },
  titleRow: {
    display: "inline-flex",
    alignItems: "center",
    position: "relative"
  },
  action: {
    position: "absolute",
    right: -48,
    top: -8,
    [theme.breakpoints.up("sm")]: {
      top: -4
    },
    [theme.breakpoints.up("lg")]: {
      top: -2
    }
  }
}));

export default PageTitle;
