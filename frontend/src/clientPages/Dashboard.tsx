import React from "react";
import { RouteComponentProps } from "@reach/router";
import { Typography, Card, Grid, Button, Avatar, Hidden, Menu, MenuItem, ListItemIcon } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { BusinessCenter, RecordVoiceOver, Help, ExpandMore, Block, EventAvailable, ChatBubbleOutline } from "@material-ui/icons";
import { LAYOUT_PADDING } from "../styles/variables";
import BoxLayout from "../components/BoxLayout";
import Image from "../images/purple-spectrum.jpg";
import withAuthentication, { AuthInjectedProps } from "../hocs/withAuthentication";

interface DashboardProps extends RouteComponentProps, AuthInjectedProps {}


const JobCard = () => {
  const classes = useStyles();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Card className={classes.jobCard}>
      <div className={classes.flexCenter}>
        <Help />
        <Avatar />
      </div>
      <div>
        <Typography variant='h6'>
          Bar Burrito
        </Typography>
        <Typography variant='subtitle2'>
          Mexican
        </Typography>
      </div>
      <div>
        <Typography variant='h6'>
          Dishwasher
        </Typography>
        <Typography variant='subtitle2'>
          Position
        </Typography>
      </div>
      <div>
        <Typography variant='h6'>
          Internship
        </Typography>
        <Typography variant='subtitle2'>
          Experience Type
        </Typography>
      </div>
      <Button variant='contained' color='primary' onClick={handleClick}>
        Action <ExpandMore />
      </Button>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        getContentAnchorEl={null}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'center',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'center',
        }}
      >
        <MenuItem onClick={handleClose}>
          <ListItemIcon>
            <Block color='primary'/>
          </ListItemIcon>
          Cancel Match
        </MenuItem>
        <MenuItem onClick={handleClose}>
          <ListItemIcon>
            <EventAvailable color='primary'/>
          </ListItemIcon>
          Schedule Interview
        </MenuItem>
        <MenuItem onClick={handleClose}>
          <ListItemIcon>
            <ChatBubbleOutline color='primary'/>
          </ListItemIcon>
          Message
        </MenuItem>
      </Menu>
    </Card>
  )
}



const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const classes = useStyles();

  return (
    <div className={classes.main}>
      <Card square className={classes.topCard}>
        <div className={classes.topCardFlexBox}>
          <Avatar className={classes.avatar} src={user.photoURL}/>
          <div>
            <Typography variant='h4' color='inherit'> 
              Welcome {user.displayName},<br/>
              You have a new match today.
            </Typography>
            <Typography variant='body1'>
              I am a third year cook student at Centennial College.
            </Typography>
          </div>
        </div>
      </Card>
      <Grid container spacing={3} className={classes.grid} justify='flex-end'>
        <Grid item xs={12}>
          <BoxLayout>
            <div  className={classes.matchingApplication}>
              <div>
                <Typography variant="h6">Matching Application</Typography>
                <Typography variant="body1" color="textSecondary">
                  <Hidden mdDown>Complete the application for acccurate matchings. By fulfilling one <br/>
                  application, you can get matched with others. </Hidden>
                </Typography>
              </div>
              <Button variant="contained" color="primary">
                <Typography noWrap>Resume </Typography>
              </Button>
            </div>
          </BoxLayout>
        </Grid>
        <Grid item xs={6}>
          <BoxLayout>
            <div className={classes.flexCenter}>
              <BusinessCenter color='primary' className={classes.icon}/>
              <div>
                <Typography variant="h6">3 New Matches</Typography>
                <Typography variant="body1" color="textSecondary">
                  <Hidden mdDown>Jobs you have matched with.</Hidden>
                </Typography>
              </div>
            </div>
          </BoxLayout>
        </Grid>
        <Grid item xs={6}>
          <BoxLayout>
            <div className={classes.flexCenter}>
              <RecordVoiceOver color='primary' className={classes.icon} />
              <div>
                <Typography variant="h6">4 Upcoming Interviews</Typography>
                <Typography variant="body1" color="textSecondary">
                  <Hidden mdDown>Check your schedule.</Hidden>
                </Typography>
              </div>
            </div>
          </BoxLayout>
        </Grid>
        <Grid item xs={12}>
          <BoxLayout>
            <div>
              <Typography variant="h6">Jobs You Have Matched With</Typography>
              <Typography variant="body1" color="textSecondary">
                Private to you.
              </Typography>
              <JobCard />
              <JobCard />
              <JobCard />
              <JobCard />
              <JobCard />
            </div>
          </BoxLayout>
        </Grid>
      </Grid>
    </div>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  main: {
    
  },
  topCard: {
    backgroundImage: `url(${Image})`,
    backgroundSize: 'cover',
    backgroundColor: 'purple',
    padding: theme.spacing(LAYOUT_PADDING),
    // There's probably a better solution than hard coding -25px
    marginTop: '-25px',
    color: '#FFFFFF',
    width: '100vw',
    marginLeft: 'calc(-50vw + 50%)'
  },
  topCardFlexBox: {
    display: "flex",
    margin: 'auto auto',
    alignItems: "center",
    maxWidth: theme.breakpoints.values.md
  },
  grid: {
    margin: `${theme.spacing(LAYOUT_PADDING)} auto`,
    maxWidth: theme.breakpoints.values.md,
  },
  avatar: {
    marginRight: theme.spacing(LAYOUT_PADDING),
    width: theme.spacing(15),
    height: theme.spacing(15)
  },
  matchingApplication: {
    display: "flex",
    alignItems: "center",
    justifyContent: 'space-between'
  },
  flexCenter: {
    display: "flex",
    alignItems: "center",
  },
  jobCard: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    padding: theme.spacing(LAYOUT_PADDING),
    alignItems: 'center',
    marginTop: theme.spacing(LAYOUT_PADDING)
  },
  icon: {
    fontSize: '400%',
    marginRight: theme.spacing(LAYOUT_PADDING)
  }
}));

export default withAuthentication(Dashboard);
