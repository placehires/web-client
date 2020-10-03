import React from "react";
import { graphql, Link, useStaticQuery } from "gatsby";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { Typography, Button, Grid, Container } from "@material-ui/core";
import PublicHeader from "../layout/PublicHeader";
import { TEXT_CAPITALIZE } from "../styles/variables";

const IMAGE_QUERY = graphql`
  query {
    file(relativePath: { eq: "home1.png" }) {
      ...fluidImage
    }
  }
`;

const IndexPage = () => {
  const classes = useStyles();
  const fluidImage = useStaticQuery(IMAGE_QUERY).file.childImageSharp.fluid;

  return (
    <>
      <PublicHeader fluidImage={fluidImage} backgroundHeight={500} color="#fff">
        <Grid container className={classes.main}>
          <Container maxWidth="lg" className={classes.content}>
            <Grid item sm={7} md={7} lg={6}>
              <Typography variant="h3">
                Meaningful connections <br />
                with every match
              </Typography>
              <Typography className={classes.paragraph}>
                Connecting young professionals to partnered restaurants with aligned expectations
                for a successful work environment.
              </Typography>
              <Button
                component={Link}
                to="our-story"
                variant="contained"
                color="primary"
                className={classes.actionButton}
              >
                Go to our story
              </Button>
            </Grid>
          </Container>
        </Grid>
      </PublicHeader>
      <Container component="div" maxWidth="lg">
        <div className={classes.noBackgroundWrapper}>
          <Typography variant="subtitle1">TIME SAVING. COST EFFECTIVE, SATISFACTION.</Typography>
          <div>
            <Typography variant="h3" display="inline" className={classes.whoWeAre}>
              Who we are?
            </Typography>
          </div>
          <Typography className={classes.description}>
            Matchii is a selection tool platform aimed at building relations at the workplace
            between employees and employers in the culinary industry. From a restaurant front, it is
            screening and selecting possible candidates for junior jobs at restaurants, including
            back and front house. From an applicant’s front, it is simply creating and filling an
            application. Collectively, our unique matching algorithm tests all candidates in the
            platform automatically that fundamentally benefits in terms of organisation of
            application as well as potentially mitigating the time taken per application.
            <br/><br/>
            Our first release will be in January 2021. Initially, Matchii will focus on junior positions* that
            will require between 0 to up to 3 years of experience. Initially we will aim to position
            students and recent graduates, however in later versions we will be available for all
            positions and experience level at restaurants.
          </Typography>
        </div>
      </Container>
    </>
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
    color: "#fff",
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
    margin: theme.spacing(1, 0, 2)
  },
  actionButton: {
    ...TEXT_CAPITALIZE
  },
  whoWeAre: {
    position: "relative",
    "&::after": {
      position: "absolute",
      left: 0,
      bottom: theme.spacing(-1),
      width: "50%",
      borderTop: `6px solid ${theme.palette.primary.main}`,
      content: "''"
    }
  },
  description: {
    marginTop: theme.spacing(5)
  },
  noBackgroundWrapper: {
    minHeight: 500,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center"
  }
}));

export default IndexPage;
