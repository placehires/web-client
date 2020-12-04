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
        <InfoSection
          subHeader="OUR IDEA"
          header="How Matchii was born"
          headerBorderWidth={112}
          minHeight={0}
        >
          As a job seeker, I was incredibly frustrated by how time consuming and monotonous the job
          seeking process was. On average, I would spend about 40 minutes per application, and at the
          end of the process, it would amount to 10-20 hours. Those are the hours that could have
          been spent on other activities. However, the most frustrating part of the process is not
          hearing back from the employers. Having spent so much time on applications, I would have
          wanted to land some interviews. It was only two weeks later that I had heard back from one
          of the employers while others had not even responded. Given the low success rate from my
          applications, I had questioned my abilities as a candidate.
          <br />
          <br />
          The truth is, that problem does not only resonate with me, but with a lot of my fellow
          peers as well. The anxiety from the job application process really takes a toll on mental
          health and school grades. That's why the Matchii Experience was founded. We want to
          redefine the job application process to make it quick yet convenient for the average job
          seekers.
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
