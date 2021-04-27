import { Grid } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import { graphql, useStaticQuery } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";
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
  const headerImage = imagesQueryResult.headerImage.childImageSharp.gatsbyImageData;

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
            fluid={imagesQueryResult.seb.childImageSharp.gatsbyImageData}
            alt="Matchii CEO Sebastian Rosas Avatar"
            linkedInUsername="sebastian-gustavo-rosas"
          />
          <AvatarItem
            fluid={imagesQueryResult.dylan.childImageSharp.gatsbyImageData}
            alt="Matchii COO Dylan Koordi Avatar"
            linkedInUsername="dylan-koordi-950576137"
          />
          <AvatarItem
            fluid={imagesQueryResult.hoang.childImageSharp.gatsbyImageData}
            alt="Matchii CTO Hoang Nguyen Avatar"
            linkedInUsername="hoangbn"
          />
          <AvatarItem
            fluid={imagesQueryResult.mariana.childImageSharp.gatsbyImageData}
            alt="Matchii Designer Mariana Marquez Avatar"
            linkedInUsername="mariana-marquez-fransi-763780118"
          />
        </Grid>
        <InfoSection
          subHeader="OUR IDEA"
          header="How Matchii was born"
          headerBorderWidth={112}
          minHeight={0}
        >
          As university students and future (and current) job seekers ourselves, we have experienced
          first-hand how the process can be time-consuming, monotonous and overall not efficient for
          our already-busy lives. On average, we would spend 40 minutes per application, amounting
          close to 20 hours by the time we are done - time that could be spent to further our
          knowledge, skill sets, or just simply to unwind (we all deserve breaks!).
          <br />
          <br />
          The most frustrating part, though, is not hearing back from employers. It is anyone’s and
          everyone’s goal to land interviews for jobs they have applied to, so not getting any
          responses, whether it be good news or bad, is very discouraging, and makes us question our
          abilities and values as candidates.
          <br />
          <br />
          This is how Matchii is born - we want to redefine the job application process to make it
          the most efficient and convenient, all the while maintaining candidates’ enthusiasm and
          passion throughout the journey.
        </InfoSection>
        <InfoSection
          subHeader="INDUSTRY"
          header="Why the restaurant industry?"
          headerBorderWidth={112}
          minHeight={0}
        >
          Matchii's vision is to target small to medium sized restaurants across the GTA. Having
          done our research, we found out that the high turnover rate is most prominent among these
          restaurants. Without dedicated HR teams, filtering for the ideal candidates becomes
          problematic. As the process continues, the long term costs of hiring become very high. In
          the near future, we will integrate our services into other industries to help more fellow
          job seekers, make the most of their time. <br />
          <br />
          Our end goal is to create more meaningful and lasting connections with the employees that
          you hire through Matchii. We strongly believe that the root of a great culture, starts
          with an efficient recruitment process. Let us help you with that step.
        </InfoSection>
      </div>
    </PublicLayout>
  );
};

const AvatarItem: React.FC<any> = ({ fluid, alt, linkedInUsername }) => {
  const classes = useStyles();

  return (
    <Grid item xs={3} className={classes.avatarWrapper}>
      <a target="_blank" rel="noreferrer" href={`https://www.linkedin.com/in/${linkedInUsername}/`}>
        <GatsbyImage image={fluid} loading="eager" className={classes.avatar} alt={alt} />
      </a>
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
