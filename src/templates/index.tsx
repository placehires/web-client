import { ExtendedButton, makeStyles } from "@matchii-dev/react-component-library";
import { Box, Container, Grid, Typography } from "@mui/material";
import { graphql } from "gatsby";
import { GatsbyImage, getImage, StaticImage } from "gatsby-plugin-image";
import React from "react";
import interviewStep from "../assets/interviewStep.svg";
import matchingStep from "../assets/matchingStep.svg";
import profileStep from "../assets/profileStep.png";
import HalfHalfImageSection from "../components/public/HalfHalfImageSection";
import HalfHalfInfoSection from "../components/public/HalfHalfInfoSection";
import InfoSection from "../components/public/InfoSection";
import IntroSection from "../components/public/IntroSection";
import StaticStepper from "../components/public/StaticStepper";
import { signUpFormUrl } from "../constants/general";
import { PUBLIC_GREY_COLOR } from "../constants/styles";
import PublicLayout from "../layout/PublicLayout";

const BoxContent: React.FC<any> = ({ iconSrc, header, content }) => {
  const { classes } = useStyles();

  return (
    <Grid item xs={12} md={4}>
      <div className={classes.boxContentWrapper}>
        <Grid container direction="column" className={classes.boxContentBody}>
          <img src={iconSrc} alt="" width={40} height={40} />
          <Typography variant="h4" className={classes.boxContentHeader}>
            {header}
          </Typography>
          <Typography className={classes.boxContentText}>{content}</Typography>
        </Grid>
      </div>
    </Grid>
  );
};

const Step: React.FC<any> = ({ img, title, bodyText }) => {
  return (
    <>
      <img src={img} alt={title} height={150} />
      <Typography variant="h4" gutterBottom>
        {title}
      </Typography>
      <Typography align="center">{bodyText}</Typography>
    </>
  );
};

const HomePage: React.FC<any> = ({ data }) => {
  const {
    mdx: {
      frontmatter: {
        seoTitle,
        mastheadTitle,
        mastheadContent,
        experienceContent,
        benefit1Icon,
        benefit2Icon,
        benefit3Icon,
        benefit1Title,
        benefit1Content,
        benefit2Title,
        benefit2Content,
        benefit3Title,
        benefit3Content,
        step1Title,
        step2Title,
        step3Title,
        step1Content,
        step2Content,
        step3Content,
        forRestaurantsTitle,
        forApplicantsTitle
      }
    },
    image1,
    restaurants,
    applicants,
    theHub,
    theBridge
  } = data;
  const { classes } = useStyles();

  const headerImage = getImage(image1);
  const restaurantsImage = getImage(restaurants);
  const applicantsImage = getImage(applicants);
  const partnershipLogos = [getImage(theHub), getImage(theBridge)];
  const howItWorksItems = [
    {
      img: profileStep,
      title: step1Title,
      bodyText: step1Content
    },
    {
      img: matchingStep,
      title: step2Title,
      bodyText: step2Content
    },
    {
      img: interviewStep,
      title: step3Title,
      bodyText: step3Content
    }
  ];

  return (
    <PublicLayout seoTitle={seoTitle} headerImage={headerImage}>
      <IntroSection
        image={headerImage}
        title={mastheadTitle}
        imageSx={{
          "picture img": {
            objectPosition: {
              xs: "67% 0px"
            }
          }
        }}
      >
        <Box
          sx={{
            maxWidth: "600px",
            textAlign: {
              sm: "left",
              xs: "center"
            }
          }}
        >
          <Typography variant="h1" component="h1" fontWeight={800} mb="1rem">
            {mastheadTitle}
          </Typography>
          <Typography
            sx={{
              mb: {
                sm: "1.5rem",
                xs: "8rem"
              }
            }}
          >
            {mastheadContent}
          </Typography>
          <ExtendedButton
            href={signUpFormUrl}
            target="_blank"
            rel="noreferrer"
            variant="contained"
            color="primary"
            size="large"
          >
            Sign Up for launch
          </ExtendedButton>
        </Box>
      </IntroSection>
      <Container>
        <HalfHalfInfoSection header="The Matchii Experience" content={experienceContent}>
          <div className={classes.experienceWrapper}>
            <StaticImage src="../assets/home2.png" alt="" height={300} />
          </div>
        </HalfHalfInfoSection>
        <InfoSection header="Benefits of Matchii Experience" backgroundColor={PUBLIC_GREY_COLOR}>
          <Grid container spacing={6}>
            <BoxContent iconSrc={benefit1Icon} header={benefit1Title} content={benefit1Content} />
            <BoxContent iconSrc={benefit2Icon} header={benefit2Title} content={benefit2Content} />
            <BoxContent iconSrc={benefit3Icon} header={benefit3Title} content={benefit3Content} />
          </Grid>
        </InfoSection>
        <InfoSection header="How it works">
          <StaticStepper
            responsiveBreakpointOrWidth={760}
            verticalFullWidth
            numberLabelSpace={2}
            items={howItWorksItems.map(({ img, title, bodyText }, index) => (
              <Step key={index} img={img} title={title} bodyText={bodyText} />
            ))}
          />
        </InfoSection>
        <InfoSection header="Organizations that trust us" backgroundColor={PUBLIC_GREY_COLOR}>
          <div className={classes.logosWrapper}>
            {partnershipLogos.map((fluidImage, index) => (
              <div className={classes.partnershipLogo} key={index}>
                <GatsbyImage image={fluidImage} loading="eager" alt="Partner Logo" />
              </div>
            ))}
          </div>
        </InfoSection>

        <HalfHalfImageSection
          leftSectionProps={{
            image: restaurantsImage,
            subtitle: "FOR RESTAURANTS",
            title: forRestaurantsTitle,
            buttonText: "For Restaurants",
            to: "/restaurants"
          }}
          rightSectionProps={{
            image: applicantsImage,
            subtitle: "FOR APPLICANTS",
            title: forApplicantsTitle,
            buttonText: "For Applicants",
            to: "/applicants",
            imageStyle: { objectPosition: "center top" }
          }}
        />
      </Container>
    </PublicLayout>
  );
};

export const homePageQuery = graphql`
  query HomePage($id: String!) {
    mdx(id: { eq: $id }) {
      frontmatter {
        seoTitle
        mastheadTitle
        mastheadContent
        experienceContent
        benefit1Icon
        benefit1Title
        benefit1Content
        benefit2Icon
        benefit2Title
        benefit2Content
        benefit3Icon
        benefit3Title
        benefit3Content
        step1Title
        step2Title
        step3Title
        step1Content
        step2Content
        step3Content
        forRestaurantsTitle
        forApplicantsTitle
      }
    }

    image1: file(relativePath: { eq: "home3.png" }) {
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

const useStyles = makeStyles()((theme) => ({
  main: {
    color: "#fff",
    height: "100%",
    alignItems: "center",
    [theme.breakpoints.down("sm")]: {
      textAlign: "center"
    }
  },
  content: {
    width: "100%",
    display: "flex",
    flexWrap: "wrap",
    [theme.breakpoints.down("md")]: {
      marginTop: theme.spacing(-6)
    }
  },
  paragraph: {
    margin: theme.spacing(1, 0, 2)
  },
  actionButton: {
    whiteSpace: "nowrap"
  },
  experienceWrapper: {
    display: "flex",
    width: "100%",
    justifyContent: "flex-end",
    [theme.breakpoints.down("md")]: {
      justifyContent: "center"
    }
  },
  boxContentWrapper: {
    position: "relative",
    backgroundColor: "#fff",
    height: "100%"
  },
  boxContentBody: {
    padding: theme.spacing(3, 2)
  },
  boxContentHeader: {
    padding: theme.spacing(1, 0)
  },
  boxContentText: {
    [theme.breakpoints.up("md")]: {
      minHeight: 72
    }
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

export default HomePage;
