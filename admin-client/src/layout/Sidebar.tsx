import React from "react";
import classNames from "classnames";
import { NavLink } from "react-router-dom";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { Drawer, Hidden, List, ListItem, ListItemText, Typography } from "@material-ui/core";
import sidebarImage from "../images/sidebar.jpg";
import {
  BOX_SHADOW,
  BLACK_COLOR,
  WHITE_COLOR,
  hexToRgbValues,
  SIDEBAR_WIDTH
} from "../utils/styles";
import { ROUTES } from "../utils/constants";

type SidebarProps = {
  logo: string;
  logoText: string;
  toggleDrawerOpen: boolean;
  closeDrawer: () => void;
};

const Sidebar: React.FC<SidebarProps> = ({ logo, logoText, toggleDrawerOpen, closeDrawer }) => {
  const classes = useStyles();

  const brand = (
    <div className={classes.logo}>
      <img src={logo} alt="logo" className={classes.logoImage} />
      <Typography variant="h6" display="inline">
        {logoText}
      </Typography>
    </div>
  );

  const links = (
    <List>
      {ROUTES.map((route, key) => {
        return (
          <NavLink
            to={route.path}
            className={classes.item}
            activeClassName={classes.activeItem}
            key={key}
            onClick={closeDrawer}
          >
            <ListItem button className={classNames(classes.itemLink, {})}>
              <route.icon className={classes.itemIcon} />
              <ListItemText
                primary={route.name}
                primaryTypographyProps={{
                  variant: "body2"
                }}
              />
            </ListItem>
          </NavLink>
        );
      })}
    </List>
  );

  return (
    <div>
      <Hidden mdUp>
        <Drawer
          variant="temporary"
          anchor="right"
          open={toggleDrawerOpen}
          classes={{
            paper: classes.drawerPaper
          }}
          onClose={closeDrawer}
          ModalProps={{
            keepMounted: true
          }}
        >
          {brand}
          <div className={classes.sidebarWrapper}>{links}</div>
          <div className={classes.background} />
        </Drawer>
      </Hidden>
      <Hidden smDown>
        <Drawer
          anchor="left"
          variant="permanent"
          open
          classes={{
            paper: classNames(classes.drawerPaper)
          }}
        >
          {brand}
          <div className={classes.sidebarWrapper}>{links}</div>
          <div className={classes.background} />
        </Drawer>
      </Hidden>
    </div>
  );
};

const activeItemStyle = (color: string) => ({
  backgroundColor: color,
  boxShadow:
    "0 12px 20px -10px rgba(" +
    hexToRgbValues(color) +
    ",.28), 0 4px 20px 0 rgba(" +
    hexToRgbValues(BLACK_COLOR) +
    ",.12), 0 7px 8px -5px rgba(" +
    hexToRgbValues(color) +
    ",.2)"
});

const useStyles = makeStyles((theme: Theme) => ({
  drawerPaper: {
    color: WHITE_COLOR,
    border: "none",
    ...BOX_SHADOW
  },
  logo: {
    position: "relative",
    padding: theme.spacing(2.5, 2),
    zIndex: 1,
    display: "flex",
    alignItems: "center",
    "&:after": {
      content: '""',
      position: "absolute",
      bottom: 0,
      height: "1px",
      right: theme.spacing(2),
      width: `calc(100% - ${theme.spacing(4)}px)`,
      backgroundColor: "rgba(" + hexToRgbValues("#b4b4b4") + ", 0.3)"
    }
  },
  logoImage: {
    width: "35px",
    margin: theme.spacing(0, 1.25)
  },
  sidebarWrapper: {
    width: SIDEBAR_WIDTH,
    overflow: "auto",
    zIndex: 1
  },
  background: {
    position: "absolute",
    height: "100%",
    width: "100%",
    backgroundSize: "cover",
    backgroundPosition: "center center",
    backgroundImage: `url(${sidebarImage})`,
    "&:after": {
      position: "absolute",
      width: "100%",
      height: "100%",
      content: '""',
      background: BLACK_COLOR,
      opacity: ".8"
    }
  },
  item: {
    textDecoration: "none",
    "&:hover,&:focus,&:visited,&": {
      color: WHITE_COLOR
    }
  },
  activeItem: {
    "& $itemLink": {
      ...activeItemStyle(theme.palette.primary.main),
      "&:hover,&:focus": {
        ...activeItemStyle(theme.palette.primary.main)
      }
    }
  },
  itemLink: {
    width: "auto",
    margin: theme.spacing(1.25, 2, 0),
    padding: theme.spacing(1.25, 2)
  },
  itemIcon: {
    marginRight: theme.spacing(2),
    opacity: 0.8
  }
}));

export default Sidebar;
