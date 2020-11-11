import { Button, Container, Grid, Typography } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import { Link, graphql, useStaticQuery } from "gatsby";
import GatsbyImage from "gatsby-image";
import React from "react";

import BackgroundImage from "../components/BackgroundImage";
import ContactUsSection from "../components/public/ContactUsSection";
import InfoSection from "../components/public/InfoSection";
import MiddleHeader from "../components/public/MiddleHeader";
import {
  FULL_SCREEN_WIDTH,
  LAYOUT_PADDING,
  TEXT_CAPITALIZE,
  headerBottomBorder,
  noBackgroundWrapper
} from "../constants/styles";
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

const CovidRecoveryPlansPage = () => {
  const classes = useStyles();
  const imagesQuery = useStaticQuery(IMAGE_QUERY);
  const headerImage = imagesQuery.image1.childImageSharp.fluid;
  const body2Image = imagesQuery.image2.childImageSharp.fluid;
  const restaurantsImage = imagesQuery.restaurants.childImageSharp.fluid;
  const applicantsImage = imagesQuery.applicants.childImageSharp.fluid;
  const partnershipLogos = [
    imagesQuery.theHub.childImageSharp.fluid,
    imagesQuery.theBridge.childImageSharp.fluid
  ];

  return (
    <PublicLayout headerPageTitle="Covid Recovery Plans" headerImage={headerImage}>
      <InfoSection subHeader="TIME SAVING. COST EFFECTIVE. SATISFACTION." header="Who we are">
        Matchii is a selection tool platform aimed at building relations at the workplace between
        employees and employers in the culinary industry. From a restaurant front, it is screening
        and selecting possible candidates for junior jobs at restaurants, including back and front
        house. From an applicant’s front, it is simply creating and filling an application.
        Collectively, our unique matching algorithm tests all candidates in the platform
        automatically that fundamentally benefits in terms of organisation of application as well as
        potentially mitigating the time taken per application.
        <br />
        <br />
        Our first release will be in January 2021. Initially, Matchii will focus on junior
        positions* that will require between 0 to up to 3 years of experience. Initially we will aim
        to position students and recent graduates, however in later versions we will be available
        for all positions and experience level at restaurants.
      </InfoSection>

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
              <GatsbyImage fluid={fluidImage} loading="eager" />
            </div>
          ))}
        </div>
      </div>
      <div className={classes.restApplicantWrapper}>
        <Grid container className={classes.restApplicantContainer}>
          <HalfImage
            image={restaurantsImage}
            subtitle="FOR RESTAURANTS"
            title={<>Recruit the best talent at the fastest&nbsp;rate</>}
            buttonText="For Restaurants"
            to="/restaurants"
            extraWidth
          />
          <HalfImage
            image={applicantsImage}
            subtitle="FOR STUDENTS"
            title={<>Matchii is the game-changer for reaching&nbsp;your career goals</>}
            buttonText="For Students"
            to="/applicants"
          />
        </Grid>
      </div>
      <ContactUsSection />
    </PublicLayout>
  );
};

const HalfImage = ({ image, subtitle, title, buttonText, to, extraWidth }: any) => {
  const classes = useStyles();
  return (
    <Grid item xs={12} md={6}>
      <BackgroundImage
        fluid={image}
        className={classes.restApplImage}
        contentClassName={classes.restApplContent}
        style={{
          width: extraWidth ? "calc(100% + 1px)" : "100%"
        }}
      >
        <Typography variant="subtitle1" align="center">
          {subtitle}
        </Typography>
        <Typography variant="h3" component="h2" align="center" className={classes.restApplTitle}>
          {title}
        </Typography>
        <Button
          component={Link}
          to={to}
          variant="contained"
          color="primary"
          className={classes.actionButton}
        >
          {buttonText}
        </Button>
      </BackgroundImage>
    </Grid>
  );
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
  actionButton: {},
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
  },
  restApplicantWrapper: {
    ...FULL_SCREEN_WIDTH,
    backgroundColor: "rgb(44, 12, 84)"
  },
  restApplicantContainer: {
    maxWidth: `calc(1128px + ${LAYOUT_PADDING}rem)`,
    marginLeft: "auto",
    marginRight: "auto"
  },
  restApplImage: {
    height: 500,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    color: "#fff"
  },
  restApplContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  },
  restApplTitle: {
    [theme.breakpoints.down("sm")]: {
      padding: theme.spacing(0, 4)
    },
    marginBottom: theme.spacing(1),
    padding: theme.spacing(0, 1),
    maxWidth: 550
  }
}));

export default CovidRecoveryPlansPage;
