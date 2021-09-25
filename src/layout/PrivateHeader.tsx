import {
  AppBar,
  Avatar,
  Badge,
  Box,
  Container,
  Grid,
  Hidden,
  IconButton,
  IconButtonProps,
  ListItemIcon,
  Menu,
  MenuItem,
  Toolbar,
  Tooltip,
  Typography
} from "@material-ui/core";
import { AvatarTypeMap } from "@material-ui/core/Avatar/Avatar";
import { makeStyles } from "@material-ui/core/styles";
import {
  AccountBox,
  ExitToApp,
  Home,
  Note,
  Notifications,
  NotificationsPaused,
  Work
} from "@material-ui/icons";
import { differenceInMonths, formatDistanceToNow } from "date-fns";
import { Link, navigate } from "gatsby";
import React, { useState } from "react";
import LoadingComponent from "../components/LoadingComponent";
import GiveFeedbackModal from "../components/profile/GiveFeedbackModal";
import ReportIssueModal from "../components/profile/ReportIssueModal";
import { APPLICANT_ROLE } from "../constants/general";
import {
  useLastFeedbackQuery,
  useNotificationsQuery,
  useReadNotificationsMutation,
  useSubscribeNotificationsSubscription
} from "../generated/graphqlHooks";
import { NotificationsQuery } from "../generated/graphqlTypes";
import { useUser } from "../hooks/authHooks";
import useForceRerender from "../hooks/useForceRerender";
import { logout } from "../services/authService";
import { addNotification } from "../utils/popupUtils";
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

const PrivateHeader: React.FC = () => {
  const [openMenu, setOpenMenu] = useState<MenuOptions>("profile");
  const [anchorEl, setAnchorEl] = useState(null);
  const [openIssue, setOpenIssue] = useState(false);
  const [openFeedback, setOpenFeedback] = useState(false);
  const user = useUser();

  const { data, loading } = useNotificationsQuery({
    variables: { receiver: user?.uid },
    skip: !user
  });

  const { data: lastFeedbackData } = useLastFeedbackQuery();
  const cantSubmitFeedback =
    differenceInMonths(new Date(), new Date(lastFeedbackData?.lastFeedback?.createdAt)) < 4;

  const forceUpdate = useForceRerender();
  const [readNotification] = useReadNotificationsMutation();
  const notificationBadgeCount = computeBadgeCount(data);
  const classes = useStyles();

  useSubscribeNotificationsSubscription({
    variables: { receiver: user?.uid },
    skip: !user,
    onSubscriptionData: ({ subscriptionData }) => {
      addNotification(subscriptionData.data.notificationAdded);
      forceUpdate(); // needed because of bug when updating apollo cache
    }
  });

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
      data.notifications.map(
        ({ _id, createdAt, read, message, redirectLink, avatarURL, avatarVariant }) => (
          <MenuItem
            key={_id}
            className={classes.notificationItem}
            onClick={() => {
              redirectLink && navigate(redirectLink);
              readNotification({ variables: { id: _id } }).then(handleAnchorClose);
            }}
          >
            <Avatar
              className={classes.menuImage}
              src={avatarURL}
              variant={avatarVariant as AvatarTypeMap["props"]["variant"]}
            >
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
                {formatDistanceToNow(new Date(createdAt), {
                  addSuffix: true
                })}
              </Typography>
            </div>
          </MenuItem>
        )
      )
    );
  };

  return (
    <AppBar position="static" color="primary">
      <Toolbar disableGutters>
        <Container maxWidth="lg">
          <Grid container justifyContent="space-between" alignItems="center">
            <Grid item>
              <SiteTitle signedIn={true} />
            </Grid>
            {user && (
              <Grid item>
                <HeaderItem onClick="/app/dashboard" text="Home">
                  <Home />
                </HeaderItem>
                {user.role === APPLICANT_ROLE && (
                  <HeaderItem onClick="/app/applications" text="Applications">
                    <Note />
                  </HeaderItem>
                )}
                <HeaderItem onClick="/app/jobs" text="Jobs">
                  <Work />
                </HeaderItem>
                <HeaderItem
                  onClick={(e) => handleOpenOptions(e, "notifications")}
                  text="Notifications"
                >
                  <Badge
                    badgeContent={notificationBadgeCount}
                    color="secondary"
                    className={classes.badge}
                  >
                    <Notifications />
                  </Badge>
                </HeaderItem>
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
                        </MenuItem>,
                        <Tooltip
                          key="feedbackTooltip"
                          title="You can only submit feedback once every 4 months"
                        >
                          <span>
                            <MenuItem
                              key="feedback"
                              disabled={cantSubmitFeedback}
                              onClick={() => {
                                handleAnchorClose();
                                setOpenFeedback(true);
                              }}
                            >
                              Give us feedback
                            </MenuItem>
                          </span>
                        </Tooltip>,

                        <MenuItem
                          key="issues"
                          onClick={() => {
                            handleAnchorClose();
                            setOpenIssue(true);
                          }}
                        >
                          Report an issue
                        </MenuItem>
                      ]
                    : renderNotifications()}
                </Menu>
                <GiveFeedbackModal
                  key="feedbackModal"
                  open={openFeedback}
                  setOpen={setOpenFeedback}
                />
                <ReportIssueModal key="issueModal" open={openIssue} setOpen={setOpenIssue} />
              </Grid>
            )}
          </Grid>
        </Container>
      </Toolbar>
    </AppBar>
  );
};

type HeaderProps = {
  children: React.ReactNode; // for icon itself
  onClick?: string | ((e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void); // use string for navigation path
  text: string;
};

const HeaderItem: React.FC<HeaderProps> = ({ onClick, text, children }) => {
  const buttonProps = {
    color: "inherit",
    ...(typeof onClick === "string"
      ? {
          component: Link,
          to: onClick
        }
      : {
          onClick
        })
  } as IconButtonProps;

  return (
    <IconButton {...buttonProps} disableRipple>
      <Box display="flex" flexDirection="column" justifyContent="center" alignItems="center">
        {children}
        <Hidden xsDown>
          <Typography variant="body2">{text}</Typography>
        </Hidden>
      </Box>
    </IconButton>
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

export default PrivateHeader;
