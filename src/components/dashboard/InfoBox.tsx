import { makeStyles } from "@matchii-dev/react-component-library";
import { Hidden, Typography } from "@mui/material";
import React from "react";
import newInterviewsImg from "../../assets/newInterviewsIcon.png";
import newMatchesImg from "../../assets/newMatchesIcon.png";
import BoxLayout from "../BoxLayout";

type InfoBoxProps = {
  type: "upcomingInterviews" | "newMatches";
  value: number;
};

// To use the InfoBox element, provide the header and desc as props and put the icon as a child element.
const InfoBox: React.FC<InfoBoxProps> = ({ type, value }) => {
  const { classes } = useStyles();

  return (
    <BoxLayout>
      <div className={classes.container}>
        {type == "upcomingInterviews" ? (
          <img src={newInterviewsImg} alt="New Interviews Icon" className={classes.icon} />
        ) : (
          <img src={newMatchesImg} alt="New Matches Icon" className={classes.icon} />
        )}
        <div>
          <Typography variant="h6">
            {value}&nbsp;{type == "upcomingInterviews" ? `Upcoming Interview` : `New Match`}
            {value != 1 && (type == "upcomingInterviews" ? "s" : "es")}
          </Typography>
          <Typography variant="body1" color="textSecondary">
            <Hidden lgDown>
              {type == "upcomingInterviews" ? "Check your schedule" : "Jobs you have matched with."}
            </Hidden>
          </Typography>
        </div>
      </div>
    </BoxLayout>
  );
};

const useStyles = makeStyles()((theme) => ({
  container: {
    display: "flex",
    alignItems: "center"
  },
  icon: {
    width: 56,
    height: 56,
    marginRight: theme.spacing(2),
    [theme.breakpoints.up("sm")]: {
      marginRight: theme.spacing(3)
    }
  }
}));

export default InfoBox;
