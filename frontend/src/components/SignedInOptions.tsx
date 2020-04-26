import React, { useState } from "react";
import withAuthentication from "../hocs/withAuthentication";
import { useQuery, useMutation, useSubscription } from "@apollo/react-hooks";
import moment from "moment";
import IconButton from "@material-ui/core/IconButton";
import Badge from "@material-ui/core/Badge";
import NotificationsIcon from "@material-ui/icons/Notifications";
import ExitToAppIcon from "@material-ui/icons/ExitToApp";
import AccountBoxIcon from "@material-ui/icons/AccountBox";
import ListItemIcon from "@material-ui/core/ListItemIcon";
import WorkIcon from "@material-ui/icons/Work";
import NotificationsPausedIcon from "@material-ui/icons/NotificationsPaused";
import Avatar from "@material-ui/core/Avatar";
import Menu from "@material-ui/core/Menu";
import MenuItem from "@material-ui/core/MenuItem";
import { makeStyles } from "@material-ui/core/styles";
import { Link, navigate } from "gatsby";
import { logout } from "../services/authService";
import Typography from "@material-ui/core/Typography";
import LoadingComponent from "./LoadingComponent";
import { addNotification } from "../services/notificationService";
import {
  NOTIFICATIONS,
  READ_NOTIFICATION,
  SUBSCRIBE_NOTIFICATIONS
} from "../apollo/operations/notificationOperations";
import { useForceUpdate } from "../utils/hooks";
import { RECRUITER_ROLE } from "../utils/constants";

const computeBadgeCount = data => {
  let count = 0;
  if (data && data.notifications) {
    data.notifications.forEach(notification => {
      if (!notification.read) count++;
    });
  }
  return count;
};

type MenuOptions = "profile" | "notifications";

const SignedInOptions = ({ user }) => {
  const [openMenu, setOpenMenu] = useState<MenuOptions>("profile");
  const [anchorEl, setAnchorEl] = useState(null);
  const { data, loading } = useQuery(NOTIFICATIONS, {
    variables: { receiver: user.uid }
  });
  const forceUpdate = useForceUpdate();
  useSubscription(SUBSCRIBE_NOTIFICATIONS, {
    variables: { receiver: user.uid },
    onSubscriptionData: ({ subscriptionData }) => {
      addNotification(user.uid, subscriptionData.data.notificationAdded);
      forceUpdate(); // needed because of bug when updating apollo cache
    }
  });
  const [readNotification, _] = useMutation(READ_NOTIFICATION);
  const notificationBadgeCount = computeBadgeCount(data);
  const classes = useStyles();

  const handleAnchorClose = () => setAnchorEl(null);

  const handleOpenOptions = (e, option: MenuOptions) => {
    setOpenMenu(option);
    setAnchorEl(e.currentTarget);
  };

  const handleProfileClick = () => {
    handleAnchorClose();
    navigate(`/app/${user.uid}`);
  };

  const renderNotifications = () => {
    const now = moment();
    if (loading)
      return (
        <MenuItem>
          <LoadingComponent />
        </MenuItem>
      );
    return data && !data.notifications.length ? (
      <MenuItem className={classes.notificationItem}>
        <ListItemIcon>
          <NotificationsPausedIcon fontSize="large" />
        </ListItemIcon>
        You have no notifications
      </MenuItem>
    ) : (
      data.notifications.map(
        ({ id, createdAt, read, message, redirectLink }) => (
          <MenuItem
            key={id}
            className={classes.notificationItem}
            onClick={() => {
              redirectLink && navigate(redirectLink);
              readNotification({ variables: { id } }).then(handleAnchorClose);
            }}
          >
            <Avatar className={classes.menuImage}>
              <NotificationsIcon />
            </Avatar>
            <div className={classes.notificationContent}>
              <Typography className={classes.notificationText} variant="body2">
                {message}
              </Typography>
              <Typography
                variant="body2"
                color={read ? "inherit" : "primary"}
                className={read ? classes.readNotification : ""}
              >
                {moment.duration(moment(createdAt).diff(now)).humanize(true)}
              </Typography>
            </div>
          </MenuItem>
        )
      )
    );
  };

  return (
    <>
      <IconButton
        color="inherit"
        edge="end"
        component={Link}
        to={user.role == RECRUITER_ROLE ? "/app/jobs" : "/app/applications"}
      >
        <WorkIcon />
      </IconButton>
      <IconButton
        color="inherit"
        edge="end"
        onClick={e => handleOpenOptions(e, "notifications")}
      >
        <Badge
          badgeContent={notificationBadgeCount}
          color="secondary"
          className={classes.badge}
        >
          <NotificationsIcon />
        </Badge>
      </IconButton>
      <IconButton
        color="inherit"
        edge="end"
        onClick={e => handleOpenOptions(e, "profile")}
      >
        <Avatar src={user.photoURL} className={classes.avatar} />
      </IconButton>
      <Menu
        id="menu-profile"
        getContentAnchorEl={null}
        anchorEl={anchorEl}
        style={{ top: 45 }}
        PaperProps={{ style: { width: 300 } }}
        open={Boolean(anchorEl)}
        onClose={handleAnchorClose}
      >
        {openMenu == "profile"
          ? [
              <MenuItem key="profile" onClick={handleProfileClick}>
                <ListItemIcon>
                  <AccountBoxIcon />
                </ListItemIcon>
                {user.displayName}
              </MenuItem>,
              <MenuItem key="logout" onClick={() => logout()}>
                <ListItemIcon>
                  <ExitToAppIcon />
                </ListItemIcon>
                Log Out
              </MenuItem>
            ]
          : renderNotifications()}
      </Menu>
    </>
  );
};

const useStyles = makeStyles(() => ({
  avatar: {
    width: "1.75rem",
    height: "1.75rem"
  },
  badge: {
    wordBreak: "keep-all"
  },
  menu: {
    width: 1000,
    "-ms-overflow-style": "none",
    "&::-webkit-scrollbar": {
      display: "none"
    }
  },
  menuImage: {
    width: 45,
    height: 45,
    marginRight: 6
  },
  notificationItem: {
    minHeight: 62,
    maxHeight: 82,
    whiteSpace: "normal",
    wordBreak: "break-word"
  },
  notificationContent: {
    maxHeight: 76
  },
  notificationText: {
    maxHeight: 57,
    overflow: "hidden",
    marginBottom: 2
  },
  readNotification: {
    opacity: 0.85
  }
}));

export default withAuthentication(SignedInOptions);
