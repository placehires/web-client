import React from "react";

import Layout from "../layout/Layout";
import SEO from "../layout/SEO";
import { Container, Typography, Avatar, Grid, Link } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";

const useStyles = makeStyles((theme: Theme) => ({
    header: {
        fontWeight: "bold",
    },
    container: {
      marginTop: theme.spacing(14),
      backgroundColor: "#fff",
      paddingTop: theme.spacing(3),
      paddingBottom: theme.spacing(3)
    },
    paper: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center"
    },
    avatar: {
      margin: theme.spacing(1),
      backgroundColor: theme.palette.secondary.main
    }
  }));

const FindRestaurants = () => {
    const classes = useStyles();
    return (
    <Container>
        <Typography variant="h4" className={classes.header}>Restaurants that you'll love</Typography>
        <Typography variant="caption">Browse the restaurants currently open for hire</Typography>

        <Grid container>

        </Grid>
    </Container>
    );
};
export default FindRestaurants;
