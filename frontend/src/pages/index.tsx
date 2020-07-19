import React from "react";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { Typography, Button, Grid, Hidden } from "@material-ui/core";
import Header from "../layout/Header";
import Image from "../images/homepage_bg.jpg";

const IndexPage = () => {
  const classes = useStyles();

  return (
    <div className={classes.root}>
      <Header />
      <Grid container className={classes.main}>
        <Grid item sm={5} md={5} lg={6} className={classes.hiddenXs} />
        <Grid item sm={6} md={6} lg={5}>
          <Typography variant="caption">MATCHII</Typography>
          <Typography variant="h4">
            IF YOU LOVE EVERYTHING ABOUT FOOD, YOU ARE IN THE RIGHT PLACE
          </Typography>
          <Typography className={classes.paragraph}>
            MATCHII has partnered up with a list of restaurants to provide students with unique
            experiential learning to become the next great chef! MATCHII users can now create job
            postings and recruit students through a matching algorithm system we have developed.
          </Typography>
          <Button variant="contained" color="primary">
            Discover restaurants
          </Button>
        </Grid>
        <Grid item sm={1} className={classes.hiddenXs} />
      </Grid>
    </div>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: "flex",
    flexFlow: "column",
    position: "fixed",
    width: "100%",
    height: "100%",
    backgroundImage: `url(${Image})`,
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    backgroundPosition: "center"
  },
  main: {
    height: "100%",
    alignItems: "center",
    [theme.breakpoints.down("xs")]: {
      padding: theme.spacing(4),
      textAlign: "center"
    }
  },
  paragraph: {
    marginBottom: theme.spacing(5)
  },
  hiddenXs: {
    [theme.breakpoints.down("xs")]: {
      display: "none"
    }
  }
}));

export default IndexPage;
