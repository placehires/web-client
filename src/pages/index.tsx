import { Container,Grid,Typography } from "@material-ui/core";
import { makeStyles,Theme } from "@material-ui/core/styles";
import { graphql,useStaticQuery } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";
import React from "react";
import BackgroundImage from "../components/BackgroundImage";
import ExtendedButton from "../components/ExtendedButton";
import HalfHalfImageSection from "../components/public/HalfHalfImageSection";
import InfoSection from "../components/public/InfoSection";
import { FULL_SCREEN_WIDTH, GOLDEN_BACKGROUND, headerBottomBorder, noBackgroundWrapper } from "../constants/styles";
import PublicLayout from "../layout/PublicLayout";

const IMAGE_QUERY = graphql`
  query {
    image1: file(relativePath: { eq: "home1.png" }) {
      ...fluidImage
    }

    image2: file(relativePath: { eq: "home2.png" }) {
      ...fluidImage
    }

    restaurants: file(relativePath: { eq: "restaurantsIntro.png" }) {
      ...fluidImage
    }

    applicants: file(relativePath: { eq: "applicantsIntro.png" }) {
      ...fluidImage
    }

    theHub: file(relativePath: { eq: "theHub.png" }) {
      ...fluidImage
    }

    theBridge: file(relativePath: { eq: "theBridge.png" }) {
      ...fluidImage
    }
  }
`;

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

const IndexPage = () => {
  const classes = useStyles();
  const imagesQuery = useStaticQuery(IMAGE_QUERY);
  const headerImage = imagesQuery.image1.childImageSharp.gatsbyImageData;
  const body2Image = imagesQuery.image2.childImageSharp.gatsbyImageData;
  const restaurantsImage = imagesQuery.restaurants.childImageSharp.gatsbyImageData;
  const applicantsImage = imagesQuery.applicants.childImageSharp.gatsbyImageData;
  const partnershipLogos = [
    imagesQuery.theHub.childImageSharp.gatsbyImageData,
    imagesQuery.theBridge.childImageSharp.gatsbyImageData
  ];

  return (
    <PublicLayout
      seoTitle="Modern Day Recruitment Done Right"
      headerImage={headerImage}
      headerContent={
        <Grid container className={classes.main}>
          <Container maxWidth="lg" className={classes.content}>
            <Grid item sm={7} md={5} lg={5}>
              <Typography variant="h3" component="h1">
                A brighter tomorrow starts with&nbsp;you
              </Typography>
              <Typography className={classes.paragraph}>
                Smart recruiting service to enhance the work culture that is embedded in
                the&nbsp;Matchii&nbsp;Experience. Coming soon.
              </Typography>
              <ExtendedButton
                href="https://docs.google.com/forms/d/e/1FAIpQLSct95NBo7RaPJphQQqRlFr__WkzCfQVJB8umkP-Yg9QJSJDug/viewform?usp=sf_link"
                target="_blank"
                variant="contained"
                color="primary"
                size="large"
                className={classes.actionButton}
                backgroundColor={GOLDEN_BACKGROUND}
              >
                Sign Up for launch
              </ExtendedButton>
            </Grid>
          </Container>
        </Grid>
      }
    >
      <InfoSection subHeader="WHO WE ARE" header="The Matchii Experience">
        Matchii is a selection tool platform aimed at building relations at the workplace between
        employees and employers in the culinary industry. From a restaurant front, it is screening
        and selecting possible candidates for junior jobs at restaurants, including back and front
        house. From an applicant’s front, it is simply creating and filling an application.
        Collectively, our unique matching algorithm tests all candidates in the platform
        automatically that fundamentally benefits in terms of organization of application as well as
        potentially mitigating the time taken per application.
        <br />
        <br />
        <em>
          Our first release will be in August 2021. Initially, Matchii will focus on junior
          positions that will require between 0 to up to 3 years of experience and will aim to
          position students and recent graduates. However, in later versions, we will be available
          for all positions and restaurant experience levels.
        </em>
      </InfoSection>
      <BackgroundImage
        image={body2Image}
        className={classes.body2Image}
        loading="eager"
        contentClassName={classes.body2ImageContent}
        alt="Why Choose Matchii"
      >
        <Container component="div" maxWidth="lg">
          <Typography variant="subtitle1">WHY CHOOSE US?</Typography>
          <div className={classes.body2HeaderWrapper}>
            <Typography
              variant="h3"
              component="h2"
              display="inline"
              className={classes.body2Header}
            >
              Benefits of Matchii Experience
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
              header="Satisfying"
              content="A match according to similarities in expectations for both parties creates a better work environment!"
            />
          </Grid>
        </Container>
      </BackgroundImage>
      <div className={classes.partnershipWrapper}>
        <Typography variant="subtitle1" align="center">
          PARTNERSHIPS
        </Typography>
        <Typography variant="h3" component="h2" align="center">
          Organizations that trust us
        </Typography>
        <div className={classes.logosWrapper}>
          {partnershipLogos.map((fluidImage, index) => (
            <div className={classes.partnershipLogo} key={index}>
              <GatsbyImage image={fluidImage} loading="eager" alt="Partner Logo" />
            </div>
          ))}
        </div>
      </div>
      <HalfHalfImageSection
        leftSectionProps={{
          image: restaurantsImage,
          subtitle: "FOR RESTAURANTS",
          title: <>Quality talents that fit your&nbsp;work culture</>,
          buttonText: "For Restaurants",
          to: "/restaurants"
        }}
        rightSectionProps={{
          image: applicantsImage,
          subtitle: "FOR APPLICANTS",
          title: (
            <>
              Fast and Easy <br />
              Applications
            </>
          ),
          buttonText: "For Applicants",
          to: "/applicants",
          imageStyle: { objectPosition: "center top" }
        }}
      />
    </PublicLayout>
  );
};

const useStyles = makeStyles((theme: Theme) => ({
  main: {
    color: "#fff",
    height: "100%",
    alignItems: "center",
    [theme.breakpoints.down("xs")]: {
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
    whiteSpace: "nowrap"
  },
  body1Wrapper: {
    ...noBackgroundWrapper()
  },
  body1Header: headerBottomBorder(theme),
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
    ...headerBottomBorder(theme, { borderColor: "#fff" })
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
  partnershipWrapper: {
    ...noBackgroundWrapper(),
    justifyContent: "normal"
  },
  logosWrapper: {
    display: "flex",
    justifyContent: "space-evenly",
    alignItems: "center",
    flex: 1,
    flexFlow: "wrap",
    alignContent: "space-evenly",
    marginTop: theme.spacing(-2)
  },
  partnershipLogo: {
    width: 200,
    margin: theme.spacing(2)
  }
}));

export default IndexPage;
