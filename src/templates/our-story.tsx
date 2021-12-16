import { makeStyles } from "@matchii-dev/react-component-library";
import { Container, Grid, Typography } from "@mui/material";
import { Theme } from "@mui/material/styles";
import { graphql } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import React from "react";
import InfoHeader from "../components/public/InfoHeader";
import InfoSection from "../components/public/InfoSection";
import IntroSection from "../components/public/IntroSection";
import { noBackgroundWrapper } from "../constants/styles";
import PublicLayout from "../layout/PublicLayout";

const AvatarItem: React.FC<any> = ({ fluid, alt, linkedInUsername, name, title }) => {
  const { classes } = useStyles();

  return (
    <Grid item xs={3} className={classes.avatarWrapper}>
      <a
        className={classes.link}
        target="_blank"
        rel="noreferrer"
        href={`https://www.linkedin.com/in/${linkedInUsername}/`}
      >
        <GatsbyImage image={fluid} loading="eager" className={classes.avatar} alt={alt} />
        <div className={classes.label}>
          <Typography variant="h6" align="center" color="textSecondary">
            {title}
          </Typography>
          <Typography variant="h6" align="center">
            {name}
          </Typography>
        </div>
      </a>
    </Grid>
  );
};

const OurStory: React.FC<any> = ({ data }) => {
  const {
    mdx: {
      frontmatter: { infoSections }
    },
    headerImage: headerImageRes,
    hoang,
    seb,
    dylan
  } = data;
  const { classes } = useStyles();
  const headerImage = getImage(headerImageRes);

  return (
    <PublicLayout>
      <IntroSection
        image={headerImage}
        title="Our Story"
        containerSx={{ height: { sm: 585, xs: 350 } }}
      >
        <Typography variant="h1" align="center" color="primary.contrastText">
          Our Story
        </Typography>
      </IntroSection>
      <Container>
        <div className={classes.bodyWrapper}>
          <InfoHeader header="ONCE UPON A TIME IT ALL BEGAN WITH…" maxWidth={700} center />
          <Grid container className={classes.avatarsWrapper}>
            <AvatarItem
              fluid={getImage(seb)}
              alt="Matchii CEO Sebastian Rosas Avatar"
              linkedInUsername="sebastian-gustavo-rosas"
              title="CEO"
              name="Sebastian Rosas"
            />
            <AvatarItem
              fluid={getImage(dylan)}
              alt="Matchii COO Dylan Koordi Avatar"
              linkedInUsername="dylan-koordi-950576137"
              title="COO"
              name="Dylan Koordi"
            />
            <AvatarItem
              fluid={getImage(hoang)}
              alt="Matchii CTO Hoang Nguyen Avatar"
              linkedInUsername="hoangbn"
              title="CTO"
              name="Hoang Nguyen"
            />
          </Grid>
          {(infoSections as any[]).map(({ header, content }, index) => (
            <InfoSection
              key={index}
              header={header}
              headerBorderWidth={112}
              minHeight={0}
              content={content}
            />
          ))}
        </div>
      </Container>
    </PublicLayout>
  );
};

export const ourStoryPageQuery = graphql`
  query OurStoryPage($id: String!) {
    mdx(id: { eq: $id }) {
      frontmatter {
        infoSections {
          header
          content
        }
      }
    }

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
  }
`;

const useStyles = makeStyles<void, "avatarWrapper">()((theme, _, classes) => {
  const gridWidthAndMargin = (theme: Theme, spacing: number) => ({
    width: `calc(100% + ${theme.spacing(spacing)})`,
    margin: theme.spacing(-spacing / 2),
    [`& .${classes.avatarWrapper}`]: {
      padding: theme.spacing(spacing / 2)
    }
  });

  return {
    bodyWrapper: {
      ...noBackgroundWrapper()
    },
    avatarsWrapper: {
      justifyContent: "center",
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
      width: "100%",
      marginBottom: theme.spacing(0.5)
    },
    link: {
      textDecoration: "none",
      color: "inherit"
    },
    label: {
      [theme.breakpoints.down("sm")]: {
        display: "none"
      }
    }
  };
});

export default OurStory;
