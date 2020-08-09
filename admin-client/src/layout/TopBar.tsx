import React, { useMemo } from "react";
import { makeStyles, Theme } from "@material-ui/core/styles";
import AppBar from "@material-ui/core/AppBar";
import Toolbar from "@material-ui/core/Toolbar";
import IconButton from "@material-ui/core/IconButton";
import Hidden from "@material-ui/core/Hidden";
import Menu from "@material-ui/icons/Menu";
import { useLocation } from "react-router-dom";
import { Typography } from "@material-ui/core";
import { ROUTES } from "../utils/constants";

type TopBarProps = {
  openDrawer: () => void;
};

const TopBar: React.FC<TopBarProps> = ({ openDrawer }) => {
  const classes = useStyles();
  const { pathname } = useLocation();

  const pageName = useMemo(() => {
    for (let i = 0; i < ROUTES.length; i++) {
      const route = ROUTES[i];
      if (pathname.includes(route.path)) return route.name;
    }
    return "";
  }, [pathname]);

  return (
    <AppBar className={classes.appBar} color="transparent">
      <Toolbar className={classes.toolbar}>
        <div className={classes.pageName}>
          <Typography variant="h5" align="center">
            {pageName}
          </Typography>
        </div>
        <Hidden mdUp>
          <IconButton color="inherit" aria-label="open drawer" onClick={openDrawer}>
            <Menu />
          </IconButton>
        </Hidden>
      </Toolbar>
    </AppBar>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  appBar: {
    position: "relative",
    boxShadow: "none",
    color: "#555555",
    padding: theme.spacing(1.25, 0)
  },
  toolbar: {
    minHeight: "50px"
  },
  pageName: {
    flex: 1
  }
}));

export default TopBar;
