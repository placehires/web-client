import { Grid } from "@material-ui/core";
import { Theme, makeStyles } from "@material-ui/core/styles";
import { graphql, useStaticQuery } from "gatsby";
import GatsbyImage from "gatsby-image";
import React from "react";

import InfoSection from "../components/public/InfoSection";
import MiddleHeader from "../components/public/MiddleHeader";
import { noBackgroundWrapper } from "../constants/styles";
import PublicLayout from "../layout/PublicLayout";

const IMAGES_QUERY = graphql`
  query {
    headerImage: file(relativePath: { eq: "ourStory.png" }) {
      ...fluidImage
    }

    hoang: file(relativePath: { eq: "hoang.png" }) {
      ...fluidImage
    }
    seb: file(relativePath: { eq: "seb.png" }) {
      ...fluidImage
    }
    dylan: file(relativePath: { eq: "dylan.png" }) {
      ...fluidImage
    }
    mariana: file(relativePath: { eq: "mariana.png" }) {
      ...fluidImage
    }
  }
`;

const OurStory = () => {
  const classes = useStyles();
  const imagesQueryResult = useStaticQuery(IMAGES_QUERY);
  const headerImage = imagesQueryResult.headerImage.childImageSharp.fluid;

  return (
    <PublicLayout headerImage={headerImage} headerPageTitle="Our Story">
      <div className={classes.bodyWrapper}>
        <MiddleHeader
          subHeader="Our Story"
          header="ONCE UPON A TIME IT ALL BEGAN WITH…"
          maxWidth={700}
        />
        <Grid container className={classes.avatarsWrapper}>
          <AvatarItem
            fluid={imagesQueryResult.seb.childImageSharp.fluid}
            alt="Matchii CEO Sebastian Rosas Avatar"
          />
          <AvatarItem
            fluid={imagesQueryResult.dylan.childImageSharp.fluid}
            alt="Matchii COO Dylan Koordi Avatar"
          />
          <AvatarItem
            fluid={imagesQueryResult.hoang.childImageSharp.fluid}
            alt="Matchii CTO Hoang Nguyen Avatar"
          />
          <AvatarItem
            fluid={imagesQueryResult.mariana.childImageSharp.fluid}
            alt="Matchii Designer Mariana Marquez Avatar"
          />
        </Grid>
        <InfoSection subHeader="OUR IDEA" header="How Matchii was born?" headerBorderWidth={112}>
          Applying for jobs can be a very time consuming and taxiing process. After spending over 3
          months on applications and landing only a handful of interviews, I reflected on my job
          hunting experience. I questioned my abilities as a candidate and whether or not I was good
          enough for any role. How many applications have I made? Well, over 60 different
          applications and roughly spending 40 minutes on each application which amounts to an
          estimated 40 hours just for applications. That is 40 hours that could have been spent on
          other activities. I was frustrated by how monotonous the job application process was.
          While I had landed a few interviews and been happy about being close to securing a
          potential placement, I always came up short in the end. On top of my school
          responsibilities, the job application process with all its empty promises, can be very
          time consuming and rather inefficient in terms of the amount of time put in and the
          eventual outcome being not as favorable. <br />
          <br />
          While talking to fellow peers, we were discussing how demanding this process was and how
          it could affect your grades. It was annoying how we had to repeat the same process over
          and over in each application. Also, how likely it was to miss out in potential
          opportunities if we did not vary our search words. <br />
          <br />I went around my school asking people about it and how their job seeking experience
          was. Most people agreed that it was not enjoyable. We wanted a solution that would
          minimize the time spent to allow us to spend time on ourselves. That's how Matchii was
          born, a solution for job seekers by job seekers.
        </InfoSection>
        <InfoSection
          subHeader="INDUSTRY"
          header="Why the restaurant industry?"
          headerBorderWidth={112}
        >
          Although this struggle is common in different fields for job seekers, we wanted to start
          with the hospitality industry because it’s an industry with high turnover and we believe
          we can start the change here. Also, it is an industry where hiring is usually through
          referrals so we want to give a better chance for those job seekers who are new to the city
          or just don’t know many people in the industry. Our goal is to offer our service in other
          industries in the upcoming years and help other job seekers like you make the most of your
          time. <br />
          <br />
          While different industries also have similar struggles, we wanted to start with the
          hospitality industry. Outside of the core reason that the industry has a high turnover
          rate, we also have a deep connection with peers who have experienced the rough end of
          their job experience. A friend of mine had been in and out of his work through an
          externship program. While he was fortunate to have secured a lot of these placements, a
          key problem that he had highlighted was a lack of culture fit. In many ways, a lot of
          employees are going through the same issue of a lack of culture fit but did they have a
          choice? To put into perspective, the root problem starts with applying to as many
          applications as possible and when 1 in however many applications was successful, the
          applicant is blinded by desperation more than the prospect of long term placements. In the
          end, it is the employers like yourselves who suffer from unmotivated employees but we as a
          company, wanted to bring a solution to this persistent problem. <br />
          <br />
          Our goal is to create more long term connections with your potential employees. We wanted
          to make your job recruitment as convenient and as efficient as possible. That’s why we
          have tackled into the many problems employers face to curate a platform that fits just for
          you. A meaningful long term connection saves time and money required to consistently train
          new employees for your restaurant.
        </InfoSection>
      </div>
    </PublicLayout>
  );
};

const AvatarItem: React.FC<any> = ({ fluid, alt }) => {
  const classes = useStyles();

  return (
    <Grid item xs={3} className={classes.avatarWrapper}>
      <GatsbyImage fluid={fluid} loading="eager" className={classes.avatar} alt={alt} />
    </Grid>
  );
};

const gridWidthAndMargin = (theme: Theme, spacing: number) => ({
  width: `calc(100% + ${theme.spacing(spacing)})`,
  margin: theme.spacing(-spacing / 2),
  "& $avatarWrapper": {
    padding: theme.spacing(spacing / 2)
  }
});

const useStyles = makeStyles((theme: Theme) => ({
  bodyWrapper: {
    ...noBackgroundWrapper()
  },
  avatarsWrapper: {
    paddingTop: theme.spacing(4),
    [theme.breakpoints.only("sm")]: {
      ...gridWidthAndMargin(theme, 2)
    },
    [theme.breakpoints.only("md")]: {
      ...gridWidthAndMargin(theme, 4)
    },
    [theme.breakpoints.up("lg")]: {
      ...gridWidthAndMargin(theme, 8)
    }
  },
  avatarWrapper: {},
  avatar: {
    width: "100%"
  }
}));

export default OurStory;
