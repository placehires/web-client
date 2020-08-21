import React from "react";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { Container } from "@material-ui/core";
import TopBar from "./TopBar";
import Sidebar from "./Sidebar";
import reactLogo from "../images/reactlogo.png";
import withAuthenticationProvider from "../hocs/withAuthenticationProvider";
import { SIDEBAR_WIDTH } from "../utils/styles";

type LayoutProps = {
  children: NonNullable<React.ReactNode>;
};

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const classes = useStyles();
  const [toggleDrawerOpen, setToggleDrawerOpen] = React.useState(false);

  return (
    <>
      <Sidebar
        logo={reactLogo} // TODO: update to matchii logo
        logoText={"Matchii Admin"}
        toggleDrawerOpen={toggleDrawerOpen}
        closeDrawer={() => setToggleDrawerOpen(false)}
      />
      <div className={classes.mainPanel}>
        <TopBar openDrawer={() => setToggleDrawerOpen(true)} />
        <Container className={classes.body}>{children}</Container>
      </div>
    </>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  mainPanel: {
    [theme.breakpoints.up("md")]: {
      width: `calc(100% - ${SIDEBAR_WIDTH}px)`
    },
    position: "relative",
    float: "right",
    maxHeight: "100%",
    width: "100%"
  },
  body: {
    marginTop: theme.spacing(4)
  }
}));

export default withAuthenticationProvider(Layout);
