import React, { useState } from "react";
import { useQuery, useMutation, useSubscription } from "@apollo/react-hooks";
import moment from "moment";
import {
  IconButton,
  Badge,
  ListItemIcon,
  Avatar,
  Menu,
  MenuItem,
  Typography,
  AppBar,
  Toolbar,
  Grid, Container
} from "@material-ui/core";
import {
  Notifications,
  ExitToApp,
  AccountBox,
  Work,
  NotificationsPaused,
  Forum
} from "@material-ui/icons";
import { makeStyles } from "@material-ui/core/styles";
import { Link, navigate } from "gatsby";
import { logout } from "../services/authService";
import LoadingComponent from "../components/LoadingComponent";
import { addNotification } from "../services/notificationService";
import {
  NOTIFICATIONS,
  READ_NOTIFICATION,
  SUBSCRIBE_NOTIFICATIONS
} from "../apollo/operations/notificationOperations";
import useForceUpdate from "../hooks/useForceUpdate";
import { RECRUITER_ROLE } from "../utils/constants";
import withAuthentication, { AuthInjectedProps } from "../hocs/withAuthentication";
import {
  NotificationsQuery,
  NotificationsQueryVariables,
  ReadNotificationsMutation,
  ReadNotificationsMutationVariables,
  SubscribeNotificationsSubscription,
  SubscribeNotificationsSubscriptionVariables
} from "../generated/graphqlTypes";
import SiteTitle from "./SiteTitle";

const computeBadgeCount = (data: NotificationsQuery) => {
  let count = 0;
  if (data && data.notifications) {
    data.notifications.forEach((notification) => {
      if (!notification.read) count++;
    });
  }
  return count;
};

type MenuOptions = "profile" | "notifications";

const PrivateHeader: React.FC<AuthInjectedProps> = ({ user }) => {
  const [openMenu, setOpenMenu] = useState<MenuOptions>("profile");
  const [anchorEl, setAnchorEl] = useState(null);
  const { data, loading } = useQuery<NotificationsQuery, NotificationsQueryVariables>(
    NOTIFICATIONS,
    {
      variables: { receiver: user.uid }
    }
  );
  const forceUpdate = useForceUpdate();
  const [readNotification] = useMutation<
    ReadNotificationsMutation,
    ReadNotificationsMutationVariables
  >(READ_NOTIFICATION);
  const notificationBadgeCount = computeBadgeCount(data);
  const classes = useStyles();

  useSubscription<SubscribeNotificationsSubscription, SubscribeNotificationsSubscriptionVariables>(
    SUBSCRIBE_NOTIFICATIONS,
    {
      variables: { receiver: user.uid },
      onSubscriptionData: ({ subscriptionData }) => {
        addNotification(subscriptionData.data.notificationAdded);
        forceUpdate(); // needed because of bug when updating apollo cache
      }
    }
  );

  const handleAnchorClose = () => setAnchorEl(null);

  const handleOpenOptions = (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
    option: MenuOptions
  ) => {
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
          <NotificationsPaused fontSize="large" />
        </ListItemIcon>
        You have no notifications
      </MenuItem>
    ) : (
      data.notifications.map(({ id, createdAt, read, message, redirectLink }) => (
        <MenuItem
          key={id}
          className={classes.notificationItem}
          onClick={() => {
            redirectLink && navigate(redirectLink);
            readNotification({ variables: { id } }).then(handleAnchorClose);
          }}
        >
          <Avatar className={classes.menuImage}>
            <Notifications />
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
      ))
    );
  };

  return (
    <AppBar position="static" color="primary">
      <Toolbar disableGutters>
        <Container maxWidth="lg" className={classes.container}>
          <Grid container justify="space-between" alignItems="center">
            <Grid item>
              <SiteTitle siteTitle="Matchii" />
            </Grid>
            <Grid item>
              <IconButton
                color="inherit"
                component={Link}
                to={user.role == RECRUITER_ROLE ? "/app/jobs" : "/app/applications"}
              >
                <Work />
              </IconButton>
              <IconButton color="inherit">
                <Forum />
              </IconButton>
              <IconButton color="inherit" onClick={(e) => handleOpenOptions(e, "notifications")}>
                <Badge
                  badgeContent={notificationBadgeCount}
                  color="secondary"
                  className={classes.badge}
                >
                  <Notifications />
                </Badge>
              </IconButton>
              <IconButton color="inherit" onClick={(e) => handleOpenOptions(e, "profile")}>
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
                          <AccountBox />
                        </ListItemIcon>
                        {user.displayName}
                      </MenuItem>,
                      <MenuItem key="logout" onClick={() => logout()}>
                        <ListItemIcon>
                          <ExitToApp />
                        </ListItemIcon>
                        Log Out
                      </MenuItem>
                    ]
                  : renderNotifications()}
              </Menu>
            </Grid>
          </Grid>
        </Container>
      </Toolbar>
    </AppBar>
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

export default withAuthentication(PrivateHeader);
