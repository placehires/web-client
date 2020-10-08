import React from "react";
import { graphql, Link, useStaticQuery } from "gatsby";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { Typography, Button, Grid, Container } from "@material-ui/core";
import { FULL_SCREEN_WIDTH, TEXT_CAPITALIZE, headerBottomBorder } from "../styles/variables";
import PublicLayout from "../layout/PublicLayout";
import BackgroundImage from "../components/BackgroundImage";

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
  const body2Image = imagesQuery.image2.childImageSharp.fluid;

  return (
    <PublicLayout
      headerImage={headerImage}
      headerContent={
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
      }
    >
      <div className={classes.body1Wrapper}>
        <Typography variant="subtitle1">TIME SAVING. COST EFFECTIVE, SATISFACTION.</Typography>
        <div>
          <Typography variant="h3" display="inline" className={classes.body1Header}>
            Who we are?
          </Typography>
        </div>
        <Typography className={classes.description}>
          Matchii is a selection tool platform aimed at building relations at the workplace between
          employees and employers in the culinary industry. From a restaurant front, it is screening
          and selecting possible candidates for junior jobs at restaurants, including back and front
          house. From an applicant’s front, it is simply creating and filling an application.
          Collectively, our unique matching algorithm tests all candidates in the platform
          automatically that fundamentally benefits in terms of organisation of application as well
          as potentially mitigating the time taken per application.
          <br />
          <br />
          Our first release will be in January 2021. Initially, Matchii will focus on junior
          positions* that will require between 0 to up to 3 years of experience. Initially we will
          aim to position students and recent graduates, however in later versions we will be
          available for all positions and experience level at restaurants.
        </Typography>
      </div>
      <BackgroundImage
        fluid={body2Image}
        className={classes.body2Image}
        loading="eager"
        contentClassName={classes.body2ImageContent}
      >
        <Container component="div" maxWidth="lg">
          <Typography variant="subtitle1">TIME SAVING. COST EFFECTIVE, SATISFACTION.</Typography>
          <div className={classes.body2HeaderWrapper}>
            <Typography variant="h3" display="inline" className={classes.body2Header}>
              Why choose us?
            </Typography>
          </div>
          <Grid container spacing={3}>
            <BoxContent
              number="01"
              header="Time Saving"
              content="Simply create your profile and let our algorithm match you to all available and relevant positions!"
            />
            <BoxContent
              number="02"
              header="Cost Saving"
              content="A more advanced match implies lower time and money spent on selection processes"
            />
            <BoxContent
              number="03"
              header="Satisfaction"
              content="A match according to similarities in expectations for both parties creates a better work environment!"
            />
          </Grid>
        </Container>
      </BackgroundImage>
      <div className={classes.body3Wrapper}>
        <Typography variant="subtitle1">CONNECT WITH US</Typography>
        <Typography variant="h3" display="inline" className={classes.body3Header}>
          Keep in touch with us.
        </Typography>
        <Button variant="contained" color="primary" className={classes.actionButton}>
          Contact us
        </Button>
      </div>
      <div className={classes.body4Wrapper}></div>
    </PublicLayout>
  );
};

const BoxContent: React.FC<any> = ({ number, header, content }) => {
  const classes = useStyles();

  return (
    <Grid item xs={12} md={4}>
      <div className={classes.boxContentWrapper}>
        <div className={classes.boxContentBackground} />
        <Grid container wrap="nowrap" className={classes.boxContentBody}>
          <Grid item className={classes.boxContentNumber}>
            <Typography variant="h3">{number}</Typography>
          </Grid>
          <Grid>
            <Typography variant="h3">{header}</Typography>
            <Typography>{content}</Typography>
          </Grid>
        </Grid>
      </div>
    </Grid>
  );
};

const noBackgroundWrapper = {
  minHeight: 500,
  padding: "32px 0",
  display: "flex",
  flexDirection: "column" as const,
  justifyContent: "center"
};

const useStyles = makeStyles((theme: Theme) => ({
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
    flexWrap: "wrap",
    [theme.breakpoints.down("sm")]: {
      marginTop: theme.spacing(-6)
    }
  },
  paragraph: {
    margin: theme.spacing(1, 0, 2)
  },
  actionButton: {
    ...TEXT_CAPITALIZE
  },
  body1Wrapper: {
    ...noBackgroundWrapper
  },
  body1Header: headerBottomBorder(theme.palette.primary.main),
  description: {
    marginTop: theme.spacing(5)
  },
  body2Image: {
    ...FULL_SCREEN_WIDTH,
    minHeight: 500,
    color: "#fff"
  },
  body2ImageContent: {
    padding: theme.spacing(6, 0)
  },
  body2HeaderWrapper: {
    marginBottom: theme.spacing(8),
    [theme.breakpoints.down("md")]: {
      marginBottom: theme.spacing(6)
    }
  },
  body2Header: {
    ...headerBottomBorder("#fff")
  },
  boxContentWrapper: {
    position: "relative"
  },
  boxContentBackground: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: "#fff",
    opacity: 0.33
  },
  boxContentBody: {
    padding: theme.spacing(4, 2),
    [theme.breakpoints.up("lg")]: {
      padding: theme.spacing(6, 2)
    }
  },
  boxContentNumber: {
    marginRight: theme.spacing(2)
  },
  body3Wrapper: {
    ...noBackgroundWrapper,
    alignItems: "center"
  },
  body3Header: {
    margin: theme.spacing(0.5, 0, 1)
  },
  body4Wrapper: {
    ...FULL_SCREEN_WIDTH
  }
}));

export default IndexPage;
