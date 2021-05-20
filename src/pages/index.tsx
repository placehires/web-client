import { Container, Grid, Typography } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { graphql, useStaticQuery } from "gatsby";
import { GatsbyImage, StaticImage } from "gatsby-plugin-image";
import React from "react";
import handshakeIcon from "../assets/icons/handshake.png";
import moneyIcon from "../assets/icons/money.png";
import watchIcon from "../assets/icons/watch.png";
import interviewStep from "../assets/interviewStep.svg";
import matchingStep from "../assets/matchingStep.svg";
import profileStep from "../assets/profileStep.png";
import ExtendedButton from "../components/ExtendedButton";
import HalfHalfImageSection from "../components/public/HalfHalfImageSection";
import HalfHalfInfoSection from "../components/public/HalfHalfInfoSection";
import InfoSection from "../components/public/InfoSection";
import StaticStepper from "../components/public/StaticStepper";
import { signUpFormUrl } from "../constants/general";
import { GOLDEN_BACKGROUND, noBackgroundWrapper, PUBLIC_GREY_COLOR } from "../constants/styles";
import PublicLayout from "../layout/PublicLayout";

const IMAGE_QUERY = graphql`
  query {
    image1: file(relativePath: { eq: "home1.png" }) {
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

const BoxContent: React.FC<any> = ({ iconSrc, header, content }) => {
  const classes = useStyles();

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

const IndexPage = () => {
  const classes = useStyles();
  const imagesQuery = useStaticQuery(IMAGE_QUERY);
  const headerImage = imagesQuery.image1.childImageSharp.gatsbyImageData;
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
                the&nbsp;Matchii&nbsp;Experience. Coming&nbsp;soon.
              </Typography>
              <ExtendedButton
                href={signUpFormUrl}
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
      <HalfHalfInfoSection
        header="The Matchii Experience"
        content="Matchii is a selection tool platform catered towards building relations between employees and employers in the culinary and warehousing industry. Across a multitude of job roles, we wanted to streamline the job searching experience for the applicant, while ensuring that the quality of the service is not jeopardized for the recruiters."
      >
        <div className={classes.experienceWrapper}>
          <StaticImage src="../assets/home2.png" alt="" placeholder="blurred" height={300} />
        </div>
      </HalfHalfInfoSection>
      <InfoSection header="Benefits of Matchii Experience" backgroundColor={PUBLIC_GREY_COLOR}>
        <Grid container spacing={6}>
          <BoxContent
            iconSrc={watchIcon}
            header="Time Saving"
            content="Simply create your profile and let our algorithm match you to all available and relevant positions!"
          />
          <BoxContent
            iconSrc={moneyIcon}
            header="Cost Saving"
            content="A more advanced match implies lower time and money spent on selection processes"
          />
          <BoxContent
            iconSrc={handshakeIcon}
            header="Unity"
            content="A dream work culture that keeps your business functioning efficiently"
          />
        </Grid>
      </InfoSection>
      <InfoSection header="How it works">
        <StaticStepper
          responsiveBreakpointOrWidth={760}
          verticalFullWidth
          numberLabelSpace={2}
          items={[
            <Step
              img={profileStep}
              title="Questionnaire/Profile"
              bodyText="Students and restaurant recruiters will first create their profile, which includes the questionnaire. This questionnaire will allow students to show off their strengths!"
            />,
            <Step
              img={matchingStep}
              title="Matching"
              bodyText="Once students have finished creating their profile, they will automatically apply to all applicable job postings using our algorithm."
            />,
            <Step
              img={interviewStep}
              title="Job Interviews"
              bodyText="Upon a successful match, the student will be able to review the description of the job as well as the role. From then, it will be a matter of scheduling that interview through our platform!"
            />
          ]}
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
  experienceWrapper: {
    display: "flex",
    width: "100%",
    justifyContent: "flex-end",
    [theme.breakpoints.down("sm")]: {
      justifyContent: "center"
    }
  },
  boxContentWrapper: {
    position: "relative",
    backgroundColor: "#fff"
  },
  boxContentBody: {
    padding: theme.spacing(3, 2)
  },
  boxContentHeader: {
    padding: theme.spacing(1, 0)
  },
  boxContentText: {
    [theme.breakpoints.up("md")]: {
      height: 72
    }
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
