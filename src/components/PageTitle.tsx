import { makeStyles } from "@matchii-dev/react-component-library";
import { AddCircle, SvgIconComponent } from "@mui/icons-material";
import { IconButton, Tooltip, Typography } from "@mui/material";
import React from "react";

type PageTitleProps = {
  title: string;
  subtitle?: string;
  action?: {
    icon: "add" | SvgIconComponent;
    onClick: () => void;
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
        <Typography variant="h3" display="inline" color="primary.main" mb="0.5rem">
          {title}
        </Typography>
        {action && (
          <Tooltip title={action.disabled ? action.disabledTooltipText : ""}>
            <span className={classes.action}>
              <IconButton onClick={action.onClick} disabled={action.disabled} size="large">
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
        <Typography paragraph mb="0" color="textSecondary" fontSize="18px">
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
    marginTop: 2
  }
}));

export default PageTitle;
