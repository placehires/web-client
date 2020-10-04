import React from "react";
import { graphql, Link, useStaticQuery } from "gatsby";
import BackgroundImage from "gatsby-background-image";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { Typography, Button, Grid, Container } from "@material-ui/core";
import PublicHeader from "../layout/PublicHeader";
import { FULL_SCREEN_WIDTH, TEXT_CAPITALIZE } from "../styles/variables";
import Footer from "../layout/Footer";

const IMAGE_QUERY = graphql`
  query {
    image1: file(relativePath: { eq: "home1.png" }) {
      ...fluidImage
    }

    image2: file(relativePath: { eq: "home2.png" }) {
      ...fluidImage
    }
  }
`;

const IndexPage = () => {
  const classes = useStyles();
  const imagesQuery = useStaticQuery(IMAGE_QUERY);
  const headerImage = imagesQuery.image1.childImageSharp.fluid;
  const body1Image = imagesQuery.image2.childImageSharp.fluid;

  return (
    <>
      <PublicHeader fluidImage={headerImage} backgroundHeight={500} color="#fff">
        <Grid container className={classes.main}>
          <Container maxWidth="lg" className={classes.content}>
            <Grid item sm={7} md={6} lg={6}>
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
            <Typography variant="h3" display="inline" className={classes.bodyHeader1}>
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
            <br />
            <br />
            Our first release will be in January 2021. Initially, Matchii will focus on junior
            positions* that will require between 0 to up to 3 years of experience. Initially we will
            aim to position students and recent graduates, however in later versions we will be
            available for all positions and experience level at restaurants.
          </Typography>
        </div>
        <BackgroundImage fluid={body1Image} className={classes.body1Image} critical>
          <Container component="div" maxWidth="lg">
            <Typography variant="subtitle1">TIME SAVING. COST EFFECTIVE, SATISFACTION.</Typography>
            <div>
              <Typography variant="h3" display="inline" className={classes.bodyHeader2}>
                Why choose us?
              </Typography>
            </div>
            <BoxContent></BoxContent>
          </Container>
        </BackgroundImage>
      </Container>
      <Footer />
    </>
  );
};

const BoxContent: React.FC<any> = ({ number, header, content }) => {
  const classes = useStyles();

  return <div className={classes.content}>wa</div>;
  // return <div className={classes.whiteBoxWrapper}
};

const halfWidthBorder = (borderColor: string) => ({
  position: "relative" as const,
  "&::after": {
    position: "absolute" as const,
    left: 0,
    bottom: -4,
    width: "50%",
    borderTop: `6px solid ${borderColor}`,
    content: "''"
  }
});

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
  bodyHeader1: halfWidthBorder(theme.palette.primary.main),
  description: {
    marginTop: theme.spacing(5)
  },
  noBackgroundWrapper: {
    minHeight: 500,
    padding: theme.spacing(4, 0),
    display: "flex",
    flexDirection: "column",
    justifyContent: "center"
  },
  body1Image: {
    ...FULL_SCREEN_WIDTH,
    height: 500,
    color: "#fff",
    padding: theme.spacing(6, 0)
  },
  bodyHeader2: halfWidthBorder("#fff"),
  boxContentWrapper: {}
}));

export default IndexPage;
