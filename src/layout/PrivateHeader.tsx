import { makeStyles } from "@matchii-dev/react-component-library";
import {
  AccountBox,
  ExitToApp,
  Menu as HomeIcon,
  Notifications,
  NotificationsPaused
} from "@mui/icons-material";
import {
  AppBar,
  Avatar,
  Badge,
  Container,
  Drawer,
  IconButton,
  Link as MuiLink,
  ListItemIcon,
  Menu,
  MenuItem,
  Toolbar,
  Tooltip,
  Typography
} from "@mui/material";
import { AvatarTypeMap } from "@mui/material/Avatar/Avatar";
import { Box } from "@mui/system";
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
  const [openDrawer, setOpenDrawer] = useState(false);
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

  const [readNotification] = useReadNotificationsMutation();
  const notificationBadgeCount = computeBadgeCount(data);
  const { classes } = useStyles();

  useSubscribeNotificationsSubscription({
    variables: { receiver: user?.uid },
    skip: !user,
    onSubscriptionData: ({ subscriptionData }) =>
      addNotification(subscriptionData.data.notificationAdded)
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
      <Toolbar disableGutters sx={{ color: "primary.contrastText" }}>
        <Container
          maxWidth="lg"
          sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
        >
          <IconButton
            sx={{ display: { xs: "inline-flex", md: "none" } }}
            onClick={() => setOpenDrawer(true)}
          >
            <HomeIcon sx={{ color: "primary.contrastText" }} />
          </IconButton>
          <SiteTitle signedIn={true} />
          {user && (
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Box
                sx={{
                  display: {
                    md: "flex",
                    xs: "none"
                  },
                  alignItems: "center"
                }}
              >
                <HeaderItem href="/app/dashboard">Dashboard</HeaderItem>
                {user.role === APPLICANT_ROLE && (
                  <HeaderItem href="/app/applications">Applications</HeaderItem>
                )}
                <HeaderItem href="/app/jobs">Jobs</HeaderItem>
                <IconButton
                  onClick={(e) => handleOpenOptions(e, "notifications")}
                  sx={{ mx: "0.5rem" }}
                >
                  <Badge
                    badgeContent={notificationBadgeCount}
                    color="secondary"
                    className={classes.badge}
                  >
                    <Notifications sx={{ color: "white" }} />
                  </Badge>
                </IconButton>
              </Box>
              <IconButton
                color="inherit"
                onClick={(e) => handleOpenOptions(e, "profile")}
                size="large"
              >
                <Avatar src={user.photoURL} sx={{ height: 32, width: 32 }} />
              </IconButton>
              <Menu
                id="appbar-menu"
                anchorEl={anchorEl}
                PaperProps={{ style: { width: 300, maxHeight: "max(50%, 500px)" } }}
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
            </Box>
          )}
          <Drawer
            anchor="left"
            open={openDrawer}
            onClose={() => setOpenDrawer(false)}
            PaperProps={{
              sx: {
                minWidth: 260
              }
            }}
          >
            <MenuItem component={Link} to="/app/dashboard">
              Dashboard
            </MenuItem>
            {user.role === APPLICANT_ROLE && (
              <MenuItem component={Link} to="/app/applications">
                Applications
              </MenuItem>
            )}
            <MenuItem component={Link} to="/app/jobs">
              Jobs
            </MenuItem>
          </Drawer>
        </Container>
      </Toolbar>
    </AppBar>
  );
};

type HeaderProps = {
  children: React.ReactNode; // for icon itself
  href: string;
};

const HeaderItem: React.FC<HeaderProps> = ({ href, children }) => {
  return (
    <MuiLink
      component={Link}
      to={href}
      sx={{ color: "inherit", display: "block", fontWeight: 600, px: "1rem" }}
      underline="none"
    >
      <Typography>{children}</Typography>
    </MuiLink>
  );
};

const useStyles = makeStyles()(() => ({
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
