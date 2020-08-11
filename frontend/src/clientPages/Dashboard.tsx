import React from "react";
import { RouteComponentProps } from "@reach/router";
import { Typography, Card, Grid, Button, Avatar, Container } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { BusinessCenter, RecordVoiceOver, Facebook, Instagram, MailOutline } from "@material-ui/icons";
import { LAYOUT_PADDING } from "../styles/variables";

type DashboardProps = RouteComponentProps;

const Dashboard: React.FC<DashboardProps> = () => {
  const classes = useStyles();

  return (
    <div className={classes.main}>
      <Card square className={classes.topCard}>
        <Avatar className={classes.avatar}/>
        <div>
          <Typography variant='h4' color='inherit'> 
            Welcome John, 
          </Typography>
          <Typography variant='h4'>
            You have a new match today.
          </Typography>
          <Typography variant='body1'>
            I am a third year cook student at Centennial College.
          </Typography>
        </div>
        <div>
          <Facebook />
          <Instagram />
          <MailOutline />
          <Button variant='contained' color='primary'>
            Message
          </Button>
        </div>
      </Card>
      <Grid container spacing={3} className={classes.grid}>
        <Grid item xs={12}>
          <Card className={classes.card2}>
            <div>
              <Typography variant="h6">Matching Application</Typography>
              <Typography variant="body1" color="textSecondary" className={classes.hiddenMdDown}>
                Complete the application for acccurate matchings. By fulfilling one application, you
                can get matched with others.
              </Typography>
            </div>
            <Button variant="contained" color="primary" className={classes.button}>
              Resume
            </Button>
          </Card>
        </Grid>
        <Grid item xs={6}>
          <Card className={classes.card}>
            <BusinessCenter color='primary' className={classes.icon}/>
            <div>
              <Typography variant="h6">3 New Matches</Typography>
              <Typography variant="body1" color="textSecondary" className={classes.hiddenMdDown}>
                Number of jobs you have matched with.
              </Typography>
            </div>
          </Card>
        </Grid>
        <Grid item xs={6}>
          <Card className={classes.card}>
            <RecordVoiceOver color='primary' className={classes.icon} />
            <div>
              <Typography variant="h6">4 Upcoming Interviews</Typography>
              <Typography variant="body1" color="textSecondary" className={classes.hiddenMdDown}>
                Check your schedule.
              </Typography>
            </div>
          </Card>
        </Grid>
        <Grid item xs={12}>
          <Card className={classes.card}>
            <div>
              <Typography variant="h6">Jobs You Have Matched With</Typography>
              <Typography variant="body1" color="textSecondary">
                Private to you.
              </Typography>
            </div>
          </Card>
        </Grid>
      </Grid>
    </div>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  main: {
    padding: theme.spacing(LAYOUT_PADDING),
  },
  hiddenMdDown: {
    [theme.breakpoints.down("md")]: {
      display: "none"
    }
  },
  topCard: {
    display: "flex",
    padding: theme.spacing(LAYOUT_PADDING),
    justifyContent: 'center',
    alignItems: "center",
    backgroundColor: 'purple',
    color: '#FFFFFF',
    position: 'absolute',
    left: '0px',
    top: '0px',
    width: '100%',
    marginTop: '64px'
  },
  grid: {
    marginTop: '180px'
  },
  avatar: {
    margin: theme.spacing(LAYOUT_PADDING),
    width: theme.spacing(15),
    height: theme.spacing(15),
  },
  button: {
    margin: theme.spacing(LAYOUT_PADDING)
  },
  card: {
    display: "flex",
    padding: theme.spacing(LAYOUT_PADDING),
    alignItems: "center"
  },
  card2: {
    display: "flex",
    padding: theme.spacing(LAYOUT_PADDING),
    alignItems: "center",
    justifyContent: 'space-between',
  },
  icon: {
    fontSize: '400%',
    marginRight: theme.spacing(LAYOUT_PADDING),
  }
}));

export default Dashboard;
