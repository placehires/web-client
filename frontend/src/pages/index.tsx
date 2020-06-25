import React from "react";

import Layout from "../layout/Layout";
import SEO from "../layout/SEO";
import {
  makeStyles,
  createStyles,
  Theme,
  createMuiTheme,
  ThemeProvider
} from "@material-ui/core/styles";
import { Typography, Button } from "@material-ui/core";
import Image from "../images/homepage_bg.jpg";


const theme = createMuiTheme({
  typography: {
    h3: {
      fontFamily: "arial",
      fontWeight: "bolder",
      fontSize: "2.5rem"
    }
  }
});

const useStyles = makeStyles((theme: Theme) =>
  createStyles({
    div: {
      paddingLeft: "55%"
    },
    button: {
      marginTop: "2em",
      backgroundColor: "#8d0982",
      color: "#FFFFFF"
    }
  })
);

const IndexPage = () => {
  const classes = useStyles();

  return (
    <>
      <Layout backgroundImg={Image}>
        <SEO title="Home" />
        <div className={classes.div}>
          <ThemeProvider theme={theme}>
            <Typography variant="caption">MATCHII</Typography>
            <Typography variant="h3">
              IF YOU LOVE EVERYTHING ABOUT FOOD, YOU ARE IN THE RIGHT PLACE
            </Typography>
            <Typography>
              MATCHII has partenered up with a list of restaurants to provide students with unique
              experiential learning to become the next great chef! MATCHII users can now create job
              postings and recruit students through a matching algorithm system we have developed.
            </Typography>

            <Button className={classes.button} variant="contained">
              Discover restaurants
            </Button>
          </ThemeProvider>
        </div>
      </Layout>
    </>
  );
};
export default IndexPage;
