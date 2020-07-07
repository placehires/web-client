import React from "react";
import Typography from "@material-ui/core/Typography";
import Grid from "@material-ui/core/Grid";
import Layout from "../layout/Layout";
import { Button } from '@material-ui/core'
import HelpIcon from '@material-ui/icons/Help';
import PeopleIcon from '@material-ui/icons/People';
import {
  makeStyles,
  createStyles,
  Theme,
  styled,
} from "@material-ui/core/styles";
import HowItWorksPic from '../images/how-it-works.png';
import { Hidden } from '@material-ui/core';



const HowItWorksPage = () => {

  const classes = useStyles();

  return (
  <Layout>

    <Grid container direction="column" spacing={10}>
      <Grid item xs={1}/>
      <Grid item container xs={10} spacing={4}>
          <Grid item container direction='column' xs={12} sm={6} spacing={1} className={classes.xsCenter}>
            <Grid item> 
              <Typography >FIND YOUR PERFECT JOB </Typography>
            </Grid>
            <Grid item>
              <Typography className={classes.header} >How It Works </Typography>
            </Grid>
            <Grid item> 
              <Typography>Match with your favorite restaurants through us. We have the latest technology and wisdom to make your time using</Typography>
            </Grid>
            {/* use smaller picture for phone-size screen */}
            <Hidden smUp>
              <Grid item><img src={HowItWorksPic} className={classes.xsPic}></img></Grid>
            </Hidden>
            <Grid item className={classes.div}>
              <HelpIcon/> <Typography style={{display: 'inline-block'}}> Fill in a questionnaire we have set up for you. </Typography>
            </Grid>
            <Grid item className={classes.div}>
              <PeopleIcon/> <Typography style={{display: 'inline-block'}}> Get Matched. </Typography>
            </Grid>
            <Grid item>
              <Button className={classes.button} variant="contained" color="secondary" size="small">
                EXPLORE RESTAURANTS
              </Button>
            </Grid>
          </Grid>
          <Hidden xsDown>
            <Grid item sm={6}><img src={HowItWorksPic}></img></Grid>
          </Hidden>
      </Grid>
      <Grid item xs={1}/>
    </Grid>
  </Layout>
  );
};

const useStyles = makeStyles((theme: Theme) =>
  createStyles({
    header: {
      fontFamily: "arial",
      fontWeight: "bolder",
      fontSize: theme.spacing(5)
    },
    div: {
      paddingLeft: "0%",
      paddingTop: theme.spacing(0),
      paddingBottom: theme.spacing(0)
    },
    button: {
      marginTop: theme.spacing(10),
      backgroundColor: "#8d0982",
    },
    xsCenter: {
      // alignContent: "center",
      [theme.breakpoints.down('sm')]: {
        alignItems: 'center'
      }
    },
    xsItem :{
      position: 'center'
    },
    xsPic:{
      paddingTop: '25px',
      paddingBottom: '25px',
      width: '90%',
      height: '90%'
    }
  })
);

export default HowItWorksPage;