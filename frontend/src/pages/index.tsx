import React from "react";
import { graphql, useStaticQuery } from "gatsby";
import BackgroundImage from "gatsby-background-image";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { Typography, Button, Grid, Container } from "@material-ui/core";
import Header from "../layout/Header";

const IMAGE_QUERY = graphql`
  query {
    file(relativePath: { eq: "homepageBg.jpg" }) {
      ...fluidImage
    }
  }
`;

const IndexPage = () => {
  const classes = useStyles();
  const fluidImage = useStaticQuery(IMAGE_QUERY).file.childImageSharp.fluid;

  return (
    <div className={classes.root}>
      <Header />
      <Grid
        container
        className={classes.main}
        component={BackgroundImage}
        fluid={fluidImage}
        critical
      >
        <Container maxWidth="lg" className={classes.content} >
          <Grid item sm={5} md={5} lg={6} className={classes.hiddenXs} />
          <Grid item sm={7} md={7} lg={6}>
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
        </Container>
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
    height: "100%"
  },
  main: {
    height: "100%",
    alignItems: "center",
    [theme.breakpoints.down("xs")]: {
      padding: theme.spacing(4),
      textAlign: "center"
    }
  },
  content: {
    width: "100%",
    display: "flex",
    flexWrap: "wrap"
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
