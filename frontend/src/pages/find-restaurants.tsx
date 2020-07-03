import React from "react";

import Layout from "../layout/Layout";
import SEO from "../layout/SEO";
import { Container, Typography, Avatar, Grid, Link, Card, CardActionArea } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { LocationOn, Whatshot, FavoriteBorder, ExpandMore } from '@material-ui/icons'

const useStyles = makeStyles((theme: Theme) => ({
    root: {
      marginTop: theme.spacing(5)
    },
    links: {
      marginRight: theme.spacing(2),
      padding: theme.spacing(1) 
    },
    linkContainer: {
      marginTop: theme.spacing(3),
      marginBottom: theme.spacing(3)
    },
    container: {
      marginTop: theme.spacing(14),
      backgroundColor: "#fff",
      padding: theme.spacing(3),
    },
    cards: {
      textAlign: "center",
      display: 'block',
      width: theme.spacing(45),
      transitionDuration: '0.3s',
      height: theme.spacing(45),
      '&:hover': {
        backgroundColor: theme.palette.primary.main,
        color: '#FFFFFF',
        '& $largeIcon': {
          fill: '#FFFFFF'
        },
        '& $medIcon': {
          fill: '#FFFFFF'
        }
      }
    },
    largeIcon: {
      marginTop: theme.spacing(5),
      height: 130,
      width: 130,
      fill: theme.palette.primary.main
    },
    medIcon: {
      margin: theme.spacing(5),
      height: 50,
      width: 50,
      fill: theme.palette.primary.main
    },
    bold: {
      fontWeight: 'bold'
    }
  }));

const FindRestaurants = () => {
    const classes = useStyles();
    return (
    <Container className={classes.root}>
      <Typography variant="h4" className={classes.bold}>Restaurants that you'll love</Typography>
      <Typography variant="body2">Browse the restaurants currently open for hire</Typography>

      <Grid container className={classes.linkContainer}>
        <Grid item >
          <Card className={classes.links} variant="outlined">
          <CardActionArea>
            <Typography>Date Posted</Typography>
            </CardActionArea>
          </Card>
        </Grid>

        <Grid item >
          <Card className={classes.links} variant="outlined">
            <CardActionArea>
              <Typography>Experience Level</Typography>
            </CardActionArea>
          </Card>
        </Grid>

        <Grid item >
          <Card className={classes.links} variant="outlined">
          <CardActionArea>
            <Typography>Company</Typography>
            </CardActionArea>
          </Card>
        </Grid>

        <Grid item >
          <Card className={classes.links} variant="outlined">
          <CardActionArea>
            <Typography>All Filters</Typography>
            </CardActionArea>
          </Card>
        </Grid>
      </Grid>


      <Grid container justify="space-around" spacing={6}>
        <Grid item>
          <Card square className={classes.cards} raised>
            <CardActionArea>
              <Container >
                <LocationOn className={classes.largeIcon}/>
                <Typography variant="h6" className={classes.bold}>Restaurants Near You</Typography>
                <Typography variant="body1">Find restaurants close to your current location</Typography>
                <ExpandMore className={classes.medIcon}/>
              </Container>
            </CardActionArea>
          </Card>
        </Grid>

        <Grid item>
          <Card square className={classes.cards} raised>
            <CardActionArea>
              <Container >
                <Whatshot className={classes.largeIcon}/>
                <Typography variant="h6" className={classes.bold}>Your Restaurant Matches</Typography>
                <Typography variant="body1">Find restaurants close to your current location</Typography>
                <ExpandMore className={classes.medIcon}/>
              </Container>
            </CardActionArea>
          </Card>
        </Grid>

        <Grid item>
        <Card square className={classes.cards} raised>
            <CardActionArea>
              <Container >
                <FavoriteBorder className={classes.largeIcon}/>
                <Typography variant="h6" className={classes.bold}>Top Picks</Typography>
                <Typography variant="body1">Find restaurants close to your current location</Typography>
                <ExpandMore className={classes.medIcon}/>
              </Container>
            </CardActionArea>
          </Card>
        </Grid>
      </Grid>
    
      <Grid container justify="space-around">

      </Grid>

    </Container>
    );
};
export default FindRestaurants;
