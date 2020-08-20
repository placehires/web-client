import React from "react";
import { Avatar, Card, Typography } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import withAuthentication, { AuthInjectedProps } from "../../hocs/withAuthentication";
import Image from "../../images/purple-spectrum.jpg";
import { LAYOUT_PADDING } from "../../styles/variables";
import BoxLayout from "../BoxLayout";

interface DashboardTopProps extends AuthInjectedProps {
  numNewMatches: number;
}

const DashboardTop: React.FC<DashboardTopProps> = ({ user, numNewMatches }) => {
  const classes = useStyles();

  return (
    <BoxLayout className={classes.topCard}>
      <div className={classes.topCardFlexBox}>
        <Avatar className={classes.avatar} src={user.photoURL} />
        <div>
          <Typography variant="h4" color="inherit">
            Welcome {user.displayName},<br />
            {numNewMatches > 0 ? "You have a new match today." : "This is your Dashboard."}
          </Typography>
          <Typography variant="body1">
            I am a third year cook student at Centennial College.
          </Typography>
        </div>
      </div>
    </BoxLayout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  topCard: {
    backgroundImage: `url(${Image})`,
    backgroundSize: "cover",
    backgroundColor: "purple",
    padding: theme.spacing(LAYOUT_PADDING),
    marginTop: theme.spacing(-LAYOUT_PADDING),
    color: "#FFFFFF",
    width: "100vw",
    marginLeft: "calc(-50vw + 50%)"
  },
  topCardFlexBox: {
    display: "flex",
    margin: "auto auto",
    alignItems: "center",
    maxWidth: theme.breakpoints.values.md
  },
  avatar: {
    marginRight: theme.spacing(LAYOUT_PADDING),
    width: theme.spacing(15),
    height: theme.spacing(15)
  }
}));

export default withAuthentication(DashboardTop);
