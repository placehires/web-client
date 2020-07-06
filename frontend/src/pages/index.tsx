import React from "react";

import Layout from "../layout/Layout";
import SEO from "../layout/SEO";
import {
  makeStyles,
  createStyles,
  Theme
} from "@material-ui/core/styles";
import { Typography, Button } from "@material-ui/core";
import Image from "../images/homepage_bg.jpg";



const IndexPage = () => {
  const classes = useStyles();

  return (
    <div className={classes.root}>
      <Layout backgroundImg={Image}>
        <SEO title="Home" />
        <div className={classes.div}>
          <Typography variant="caption">MATCHII</Typography>
          <Typography className={classes.header}>
            IF YOU LOVE EVERYTHING ABOUT FOOD, YOU ARE IN THE RIGHT PLACE
          </Typography>
          <Typography className={classes.paragraph}>
            MATCHII has partenered up with a list of restaurants to provide students with unique
            experiential learning to become the next great chef! MATCHII users can now create job
            postings and recruit students through a matching algorithm system we have developed.
          </Typography>

          <Button variant="contained" color="secondary">
            Discover restaurants
          </Button>
        </div>
      </Layout>
    </div>
  );
};


const useStyles = makeStyles((theme: Theme) =>
  createStyles({
    root: {
      
    },
    header: {
      fontFamily: "arial",
      fontWeight: "bolder",
      fontSize: theme.spacing(5)
    },
    div: {
      paddingLeft: "55%",
      paddingTop: theme.spacing(23),
      height: '100vh',
      [theme.breakpoints.down('sm')]: {
        paddingLeft: 0,
        textAlign:'center',
      },
    },
    paragraph: {
      marginBottom: theme.spacing(5)
    },
    button: {
      marginTop: theme.spacing(5),
      backgroundColor: "#8d0982",
      color: "#FFFFFF"
    }
  })
);

export default IndexPage;
